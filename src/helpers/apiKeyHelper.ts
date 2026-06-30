import { UI_ASK_API_KEY_LABELS } from '@consts/ui-const';
import { env, Uri } from 'vscode';
import { UIMessageHelper } from './uiMessageHelper';

export class ApiKeyHelper {
    static getApiKey = async (providerName: string, url: string): Promise<string | undefined> => {
        await env.openExternal(Uri.parse(url));

        const result = await UIMessageHelper.showApiKeyInfo(providerName);

        return result ? await UIMessageHelper.showPrompt(UI_ASK_API_KEY_LABELS.prompt, UI_ASK_API_KEY_LABELS.placeholder) : undefined;
    };
}