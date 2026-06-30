import { ExtensionContext } from 'vscode';

type AIProviderCredential = {
    create: (context: ExtensionContext) => Promise<boolean>;
    read: (context: ExtensionContext) => Promise<string | undefined>;
    delete: (context: ExtensionContext) => Promise<boolean>;
};

export type AIProvider = {
    name: string;
    value: string;
    url: string;
    credential: AIProviderCredential;
    buildHeaders: (context: ExtensionContext) => Promise<Record<string, string> | undefined>;
    buildBody: (prompt: string) => object;
    parseResponse: (data: any) => string;
};