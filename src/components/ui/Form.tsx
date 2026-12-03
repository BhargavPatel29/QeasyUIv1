import React from 'react';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
    enableEnterNext?: boolean;
}

const Form: React.FC<FormProps> = ({ 
    children, 
    enableEnterNext = true, 
    onKeyDown, 
    ...props 
}) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
        // Call existing onKeyDown if provided
        if (onKeyDown) onKeyDown(e);

        if (enableEnterNext && e.key === 'Enter') {
            const target = e.target as HTMLElement;
            
            // Skip logic for textareas (allow manual new line) and submit buttons
            const tagName = target.tagName.toLowerCase();
            const type = (target as any).type;
            
            if (tagName === 'textarea' || type === 'submit') {
                return;
            }

            e.preventDefault();
            
            const form = e.currentTarget;
            // Get all focusable elements within the form
            const focusableSelector = 'input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]):not([type="button"])';
            
            // Note: We include buttons but often exclude type="button" if they are just UI controls
            // Actually, many of our Select components use type="button" for the display.
            // We should include them if they are part of the tab sequence.
            const allFocusable = Array.from(form.querySelectorAll('input, select, textarea, button')) as HTMLElement[];
            
            // Filter only visible and focusable elements
            const visibleFocusable = allFocusable.filter(el => {
                const style = window.getComputedStyle(el);
                return (
                    style.display !== 'none' && 
                    style.visibility !== 'hidden' && 
                    el.getAttribute('tabindex') !== '-1' &&
                    !(el as any).disabled
                );
            });

            const index = visibleFocusable.indexOf(target);
            
            if (index > -1 && index < visibleFocusable.length - 1) {
                const nextElement = visibleFocusable[index + 1];
                nextElement.focus();
                
                // If it's an input, select the text for easier editing
                if (nextElement instanceof HTMLInputElement) {
                    nextElement.select();
                }
            }
        }
    };

    return (
        <form onKeyDown={handleKeyDown} {...props}>
            {children}
        </form>
    );
};

export default Form;

