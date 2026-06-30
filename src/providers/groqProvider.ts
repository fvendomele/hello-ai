import { PROVIDERS } from '@consts/provider-const';
import { DEFAULT_CONTENT, DEFAULT_HEADERS } from '@consts/request-const';
import { ProviderHelper } from '@helpers/providerHelper';
import { AIProvider } from '@typings/aiProvider';
import { ExtensionContext } from 'vscode';

export const groqProvider: AIProvider = {
    name: PROVIDERS.groq.name,
    value: PROVIDERS.groq.value,
    url: PROVIDERS.groq.url,
    credential: {
        create: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.createCredential(
            context,
            PROVIDERS.groq.name,
            PROVIDERS.groq.keyUrl,
            PROVIDERS.groq.value
        ),

        read: async (context: ExtensionContext): Promise<string | undefined> => await ProviderHelper.readCredential(
            context,
            PROVIDERS.groq.value
        ),

        delete: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.deleteCredential(
            context,
            PROVIDERS.groq.value
        ),
    },

    buildHeaders: async function (context: ExtensionContext): Promise<Record<string, string> | undefined> {
        const credential = await this.credential.read(context);

        return credential ? DEFAULT_HEADERS(credential) : undefined;
    },

    buildBody: (prompt: string) => ({
        model: PROVIDERS.groq.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: PROVIDERS.groq.temperature
    }),

    parseResponse: (data: any) => DEFAULT_CONTENT(data)
};