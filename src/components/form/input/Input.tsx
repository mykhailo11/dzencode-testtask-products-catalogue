'use client'

import styles from "@/components/form/input/Input.module.css";
import { ReactNode, useState } from "react";

type Props = {
    value?: string,
    className?: string,
    id?: string
    name?: string,
    type: string,
    checked?: boolean,
    placeholder?: string,
    label?: string,
    inline?: boolean
};

export default function Input({ placeholder, value, className, id, name, type, checked = false, inline = true, label }: Props): ReactNode {
    const [current, setCurrent] = useState<string | undefined>(value ?? "");
    return (
        <div className={`flex ${inline ? "flex-row items-baseline" : "flex-col"} ${className ?? ""} gap-2`}>
            {label && <label className={styles["label"]} htmlFor={id}>{label}{inline ? ":" : ""}</label>}
            <input className={`${styles["input"]}`} id={id} type={type} checked={checked} name={name}
                placeholder={placeholder} value={current} onChange={(event) => setCurrent(event.target.value)}/>
        </div>
    )
}