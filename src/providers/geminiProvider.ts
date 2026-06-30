import { PROVIDERS } from '@consts/provider-const';
import { STORE_KEY } from '@consts/storeKey-const';
import { ProviderHelper } from '@helpers/providerHelper';
import { AIProvider } from '@typings/aiProvider';
import { ExtensionContext } from 'vscode';

export const geminiProvider: AIProvider = {
    name: PROVIDERS.gemini.name,
    value: PROVIDERS.gemini.value,
    url: `${PROVIDERS.gemini.url}/${PROVIDERS.gemini.model}`,

    credential: {
        create: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.createCredential(
            context,
            PROVIDERS.gemini.name,
            PROVIDERS.gemini.keyUrl,
            PROVIDERS.gemini.value
        ),

        read: async (context: ExtensionContext): Promise<string | undefined> => await ProviderHelper.readCredential(
            context,
            STORE_KEY.apiKey(PROVIDERS.gemini.value)
        ),

        delete: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.deleteCredential(
            context,
            STORE_KEY.apiKey(PROVIDERS.gemini.value)
        ),
    },

    buildHeaders: async function (context: ExtensionContext): Promise<Record<string, string> | undefined> {
        const credential = await this.credential.read(context);

        if (credential) {
            return {
                'Content-Type': 'application/json',
                'x-goog-api-key': credential
            };
        }

        return undefined;
    },

    buildBody: (prompt: string): object => ({ contents: [{ parts: [{ text: prompt }] }] }),

    parseResponse: (data: any): string => data.candidates[0].content.parts[0].text
};