import styles from '@/components/data/topbar/Topbar.module.css';
import Input from '@/components/form/input/Input';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { ReactNode } from 'react';

type Filter = {
    name?: string,
    label?: string,
    options?: Record<string, string>,
    value?: string
};

type Props = {
    className?: string
    title: string
    count?: number,
    add?: string,
    namespace?: string,
    filters?: Filter[]
};

export default async function Topbar({ className, title, count, add, filters, namespace }: Props): Promise<ReactNode> {
    const t = await getTranslations(namespace)
    return (
        <div className={`${className ?? ''} ${styles["topbar"]}`}>
            {add && <Link href={add}>
                {/* gererated with AI */}
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-label="Add item">
                    <circle cx="16" cy="16" r="16" fill="var(--color-accent-600)" />
                    <circle cx="16" cy="16" r="14" fill="var(--color-accent-500)" />
                    <path d="M16 10V22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path d="M10 16H22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </Link>}
            <h1 className="mx-5">{title}{count ? ` / ${count}`: ''}</h1>
            {filters?.map((filter: Filter, index: number) => (
                <Input key={index} label={filter.label ? t(filter.label) : ''} type={filter.options ? "select" : "text"} placeholder={filter.label ? t(filter.label) : ''} value={filter.value} name={filter.name} />
            ))}
        </div>
    );
}
