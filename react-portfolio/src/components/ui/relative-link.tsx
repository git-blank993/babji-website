import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';
import React from 'react';

interface RelativeLinkProps extends Omit<LinkProps, 'to'> {
    className?: string;
    to?: string;
    href?: string;
}

export default function RelativeLink({ className, to, href, ...props }: RelativeLinkProps) {
    const destination = to || href;

    if (!destination) return null;

    // If it's an external link, use standard <a> tag
    if (typeof destination === 'string' && (destination.startsWith('http') || destination.startsWith('mailto'))) {
        return (
            <a
                href={destination}
                className={className}
                {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
            >
                {props.children}
            </a>
        );
    }

    // Otherwise use React Router Link
    return (
        <Link className={cn(className)} to={destination} {...props} />
    );
}
