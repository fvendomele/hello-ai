import { geminiProvider } from '@providers/geminiProvider';
import { githubProvider } from '@providers/githubProvider';
import { groqProvider } from '@providers/groqProvider';
import { mistralProvider } from '@providers/mistalProvider';
import { AIProvider } from '@typings/aiProvider';
import { ProviderQuickPickItem } from '@typings/providerQuickPickItem';
import { ExtensionContext } from 'vscode';

const providers: AIProvider[] = [
    geminiProvider,
    githubProvider,
    groqProvider,
    mistralProvider
];

export const providerManager = {
    getProviderByValue: (value: string): AIProvider | undefined => providers.find(p => p.value == value),

    getProviderQuickPickItems: (): ProviderQuickPickItem[] => providers.map(p => ({
        label: p.name,
        value: p.value
    })),

    getConnectedProviderQuickPickItems: async (context: ExtensionContext): Promise<ProviderQuickPickItem[]> => {
        const items = await Promise.all(
            providers.map(async (p) => {
                const credential = await p.credential.read(context);
                const item = {
                    label: p.name,
                    value: p.value
                };

                return credential ? item : undefined;
            })
        );

        return items.filter(i => i !== undefined);
    },
};