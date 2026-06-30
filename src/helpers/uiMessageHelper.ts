import { UI_ASK_API_KEY_LABELS } from '@consts/ui-const';
import { ProviderQuickPickItem } from '@typings/providerQuickPickItem';
import { StatusBarAlignment, StatusBarItem, window } from 'vscode';

export class UIMessageHelper {
    static showSelector = async (items: ProviderQuickPickItem[], placeholder: string) => await window.showQuickPick(items, { placeHolder: placeholder });

    static showInfo = (msg: string) => window.showInformationMessage(msg);

    static showError = (msg: string) => window.showErrorMessage(msg);

    static showStatus = (msg: string) => {
        const statusBarItem = window.createStatusBarItem(StatusBarAlignment.Right);

        statusBarItem.text = msg;
        statusBarItem.show();

        return statusBarItem;
    };

    static hideStatus = (statusBarItem: StatusBarItem): void => {
        statusBarItem.hide();
        statusBarItem.dispose();
    };

    static showApiKeyInfo = async (name: string): Promise<boolean> => {
        const selection = await window.showInformationMessage(
            UI_ASK_API_KEY_LABELS.title(name),
            {
                modal: true,
                detail: UI_ASK_API_KEY_LABELS.message(name)
            },
            UI_ASK_API_KEY_LABELS.okLabel,
        );

        return selection === UI_ASK_API_KEY_LABELS.okLabel;
    };

    static showPrompt = async (prompt: string, placeholder: string): Promise<string | undefined> => await window.showInputBox({
        prompt: prompt,
        password: true,
        placeHolder: placeholder
    });
}