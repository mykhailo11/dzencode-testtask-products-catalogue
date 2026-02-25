import styles from "@/components/ui/header/Header.module.css";
import { ReactNode } from "react";

type Props = {
    icon: ReactNode
    title: string
    children?: ReactNode,
    className?: string
};

export default function Header({ icon, title, children, className }: Props): ReactNode {
    return (
        <header className={`${styles["header"]} ${className}`}>
            <div>
                <div className="flex items-center gap-2 text-accent-500">
                    {icon}
                    <div className="uppercase">{title}</div>
                </div>
                <div className={styles["content"]}>{children}</div>
                <div></div>
            </div>
        </header>
    );
}