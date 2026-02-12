'use client';

import React, { useMemo, useState, useEffect } from 'react';

// Simplified prop type to avoid full Next.js Link complexity for this specific use case
interface RelativeLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
}

// Add types for global window variables
declare global {
    interface Window {
        __RELATIVE_PATH_PREFIX__?: string;
    }
}

export const getRelativePath = (targetPath: string) => {
    if (targetPath.startsWith('http') || targetPath.startsWith('mailto')) {
        return targetPath;
    }

    // If exact anchor on current page
    if (targetPath.startsWith('#')) return targetPath;

    // Default to ./ if we don't know the depth (e.g. dev mode)
    let prefix = './';

    // Use injected global variable if available
    if (typeof window !== 'undefined' && window.__RELATIVE_PATH_PREFIX__) {
        prefix = window.__RELATIVE_PATH_PREFIX__;
    }

    // Split hash/query
    const [pathPart, ...rest] = targetPath.split(/[?#]/);
    const suffix = targetPath.slice(pathPart.length);

    // Target path handling
    // Remove leading slash
    const cleanTarget = pathPart.startsWith('/') ? pathPart.slice(1) : pathPart;

    // If empty (Root), just prefix + index.html
    if (!cleanTarget) {
        return `${prefix}index.html${suffix}`;
    }

    // Combine prefix and clean target
    let finalPath = `${prefix}${cleanTarget}`;

    // Check if it ends in / or has extension
    const hasExtension = finalPath.split('/').pop()?.includes('.');

    if (!hasExtension) {
        if (!finalPath.endsWith('/')) {
            finalPath += '/';
        }
        finalPath += 'index.html';
    }

    return finalPath + suffix;
};

export default function RelativeLink({ href, ...props }: RelativeLinkProps) {
    // Initialize with href (server state) to avoid initial mismatch
    const [finalHref, setFinalHref] = useState(href);

    // useEffect(() => {
    //     // Update to relative path on client
    //     setFinalHref(getRelativePath(href));
    // }, [href]);

    // But Render-time we don't know the depth easily without passing props or Context.
    // However, since we are doing a "post-build fix" script anyway, 
    // we COULD strictly rely on that script to rewrite these hrefs too?
    // Maybe... but maintaining logic in two places is hard.

    // Actually, if we use this component, the static HTML will have `<a href="/about">`.
    // Clicking it WITHOUT JS will go to `file:///about` (Broken).
    // So for purely static HTML (no JS), this component alone isn't enough unless JS runs.

    // Users complained "JS is not working". If JS works, this component works.
    // If JS fails, this fails.

    // But wait, the user said "file:///about for all the links".
    // This confirms JS didn't change it, OR JS changed it to something wrong.

    // If we want it to work WITHOUT JS (or before JS loads), 
    // we need `scripts/post-build-fix.ts` to ALSO rewrite these links.
    // But `post-build-fix.ts` blindly replacing href="./" might trigger issues.

    // Let's rely on JS being fixed primarily. 
    // And if `post-build-fix` fixes hydration, JS will run and fix links.

    return (
        <a {...props} href={finalHref} suppressHydrationWarning />
    );
}
