import { useMutation } from '@tanstack/react-query';
import { explainCode } from '../services/openaiService';

export const useExplainCode = () => {
    return useMutation({
        mutationFn: (code: string) => explainCode(code),
    });
};
