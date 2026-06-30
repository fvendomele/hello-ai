import { PROVIDERS } from '@consts/provider-const';
import { DEFAULT_BODY, DEFAULT_CONTENT, DEFAULT_HEADERS } from '@consts/request-const';
import { ProviderHelper } from '@helpers/providerHelper';
import { AIProvider } from '@typings/aiProvider';
import { ExtensionContext } from 'vscode';

export const mistralProvider: AIProvider = {
    name: PROVIDERS.mistral.name,
    value: PROVIDERS.mistral.value,
    url: PROVIDERS.mistral.url,

    credential: {
        create: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.createCredential(
            context,
            PROVIDERS.mistral.name,
            PROVIDERS.mistral.keyUrl,
            PROVIDERS.mistral.value
        ),

        read: async (context: ExtensionContext): Promise<string | undefined> => await ProviderHelper.readCredential(
            context,
            PROVIDERS.mistral.value
        ),

        delete: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.deleteCredential(
            context,
            PROVIDERS.mistral.value
        ),
    },

    buildHeaders: async function (context: ExtensionContext): Promise<Record<string, string> | undefined> {
        const credential = await this.credential.read(context);

        return credential ? DEFAULT_HEADERS(credential) : undefined;
    },

    buildBody: (prompt: string): object => DEFAULT_BODY(PROVIDERS.mistral.model, prompt),

    parseResponse: (data: any): string => DEFAULT_CONTENT(data)
};