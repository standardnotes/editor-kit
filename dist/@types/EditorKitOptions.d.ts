import type { LocalizationOptions } from '@standardnotes/component-relay';
export declare type EditorKitMode = 'plaintext' | 'html' | 'markdown' | 'json';
export declare type EditorKitOptions = {
    mode: EditorKitMode;
    /** Loads locale catalogs through Component Relay using the editor's ttag instance. */
    localization?: LocalizationOptions;
    /**
     * For Component Relay saving. Indicates if debouncer is enabled.
     */
    coallesedSaving?: boolean;
    /**
     * For Component Relay saving. Indicates what the debouncer ms delay should be set to.
     */
    coallesedSavingDelay?: number;
};
