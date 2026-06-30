import { PROVIDERS } from '@consts/provider-const';
import { DEFAULT_BODY, DEFAULT_CONTENT, DEFAULT_HEADERS } from '@consts/request-const';
import { STORE_KEY } from '@consts/storeKey-const';
import { ProviderHelper } from '@helpers/providerHelper';
import { AIProvider } from '@typings/aiProvider';
import { authentication, ExtensionContext } from 'vscode';

export const githubProvider: AIProvider = {
    name: PROVIDERS.github.name,
    value: PROVIDERS.github.value,
    url: PROVIDERS.github.url,

    credential: {
        create: async (context: ExtensionContext): Promise<boolean> => {
            try {
                const session = await authentication.getSession(
                    'github',
                    ['read:user'],
                    { createIfNone: true }
                );

                await context.secrets.store(
                    STORE_KEY.token(PROVIDERS.github.value),
                    session.accessToken
                );

                return true;
            } catch {
                return false;
            }
        },

        read: async (context: ExtensionContext): Promise<string | undefined> => await ProviderHelper.readCredential(
            context,
            STORE_KEY.token(PROVIDERS.github.value)
        ),

        delete: async (context: ExtensionContext): Promise<boolean> => await ProviderHelper.deleteCredential(
            context,
            STORE_KEY.token(PROVIDERS.github.value)
        )
    },

    buildHeaders: async function (context: ExtensionContext): Promise<Record<string, string> | undefined> {
        const credential = await this.credential.read(context);

        return credential ? DEFAULT_HEADERS(credential) : undefined;
    },

    buildBody: (prompt: string): object => DEFAULT_BODY(PROVIDERS.github.model, prompt),

    parseResponse: (data: any): string => DEFAULT_CONTENT(data)
};