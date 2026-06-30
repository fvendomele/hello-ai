import { ExtensionContext } from 'vscode';
import { ApiKeyHelper } from '@helpers/apiKeyHelper';
import { STORE_KEY } from '@consts/storeKey-const';

export class ProviderHelper {
    static createCredential = async (context: ExtensionContext, name: string, keyUrl: string, key: string): Promise<boolean> => {
        const apiKey = await ApiKeyHelper.getApiKey(name, keyUrl);

        if (!apiKey) return false;

        await context.secrets.store(STORE_KEY.apiKey(key), apiKey);

        return true;
    };

    static readCredential = async (context: ExtensionContext, key: string): Promise<string | undefined> => await context.secrets.get(key);

    static deleteCredential = async (context: ExtensionContext, key: string): Promise<boolean> => {
        const secret = await ProviderHelper.readCredential(context, key);

        if (secret) {
            await context.secrets.delete(key);

            return true;
        }

        return false;
    };
}