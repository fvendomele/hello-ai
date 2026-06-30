import { HTTP_STATUS_LABELS } from '@consts/status-const';
import { UI_CALL_AI_LABELS, UI_CONNECT_LABELS, UI_DISCONNECT_LABELS } from '@consts/ui-const';
import { VSCODE_CMDS } from '@consts/vscodeCmd-const';
import { CodeDefinitionHelper } from '@helpers/codeDefinitionHelper';
import { UIMessageHelper } from '@helpers/uiMessageHelper';
import { providerManager } from '@providers/providerManager';
import { AIProvider } from '@typings/aiProvider';
import { ProviderQuickPickItem } from '@typings/providerQuickPickItem';
import { commands, ExtensionContext, workspace } from 'vscode';

export const aiService = {
    connect: async (context: ExtensionContext): Promise<void> => {
        const items: ProviderQuickPickItem[] = providerManager.getProviderQuickPickItems();

        if (!items.length) return;

        const item: ProviderQuickPickItem | undefined = await UIMessageHelper.showSelector(items, UI_CONNECT_LABELS.placeholder);

        if (!item) return;

        const provider: AIProvider | undefined = providerManager.getProviderByValue(item.value);

        if (!provider) return;

        const created = await provider.credential.create(context);

        if (created)
            UIMessageHelper.showInfo(UI_CONNECT_LABELS.succeeded(provider.name));
        else
            UIMessageHelper.showError(UI_CONNECT_LABELS.failed);
    },

    disconnect: async (context: ExtensionContext): Promise<void> => {
        const items: ProviderQuickPickItem[] = await providerManager.getConnectedProviderQuickPickItems(context);

        if (!items.length) {
            UIMessageHelper.showInfo(UI_DISCONNECT_LABELS.noProvider);
            return;
        }

        const item: ProviderQuickPickItem | undefined = await UIMessageHelper.showSelector(items, UI_DISCONNECT_LABELS.placeholder);

        if (!item) return;

        const provider: AIProvider | undefined = providerManager.getProviderByValue(item.value);

        if (!provider) return;

        const deleted = await provider.credential.delete(context);

        if (deleted)
            UIMessageHelper.showInfo(UI_DISCONNECT_LABELS.message(provider.name));
    },

    main: async (context: ExtensionContext): Promise<void> => {
        const items: ProviderQuickPickItem[] = await providerManager.getConnectedProviderQuickPickItems(context);

        if (!items.length) {
            UIMessageHelper.showError(UI_CALL_AI_LABELS.noProvider);
            return;
        }

        const item = items.length == 1 ? items[0] : await UIMessageHelper.showSelector(items, UI_CALL_AI_LABELS.placeholder);

        if (item === undefined) return;

        const provider = providerManager.getProviderByValue(item.value);

        if (!provider) return;

        const dataForPrompt = await CodeDefinitionHelper.getElementsToPrompt();

        if (!dataForPrompt) {
            UIMessageHelper.showError(UI_CALL_AI_LABELS.invalidData);
            return;
        }

        const { research, definitions } = dataForPrompt;
        const promptDefinitions = [...definitions].join('\n');
        const prompt = UI_CALL_AI_LABELS.prompt(research, promptDefinitions);

        const headers = await provider.buildHeaders(context);

        if (headers === undefined) return;

        const statusBarItem = UIMessageHelper.showStatus(UI_CALL_AI_LABELS.waiting(provider.name));

        const response = await fetch(provider.url, {
            method: 'POST',
            headers,
            body: JSON.stringify(provider.buildBody(prompt))
        });

        UIMessageHelper.hideStatus(statusBarItem);

        if (!response.ok) {
            switch (response.status) {
                case 401:
                case 429:
                case 503:
                    UIMessageHelper.showError(HTTP_STATUS_LABELS[response.status]);
                    break;
                default: UIMessageHelper.showError(HTTP_STATUS_LABELS.default(response.status));
            }
        } else {
            const data = await response.json();
            const doc = await workspace.openTextDocument({
                content: provider.parseResponse(data) + UI_CALL_AI_LABELS.responseFrom(provider.name),
                language: 'markdown'
            });

            await commands.executeCommand(
                VSCODE_CMDS.review,
                doc.uri
            );
        }
    },
};