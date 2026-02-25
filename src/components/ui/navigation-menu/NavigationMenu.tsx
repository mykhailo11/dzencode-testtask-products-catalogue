"use client"

import { ReactNode } from "react";
import styles from "@/components/ui/navigation-menu/NavigationMenu.module.css";
import properties from "@/config/properties.json";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

type Props = {
    className?: string
};

export default function NavigationMenu({ className }: Props): ReactNode {
    const t = useTranslations("Navigations");
    const pathname = usePathname();
    return (
        <nav className={`${styles["navigation-menu"]} ${className}`}>
            {
                Object.values(properties.navigation).map(({ key, path }, index: number) => (
                    <Link className={`${styles["link"]} ${`${path}` === pathname ? styles["active"] : ""}`} key={index} href={path}>{t(key)}</Link>
                ))
            }
        </nav>
    )
}