'use client'

import { ReactNode, useEffect, useMemo, useState } from "react";

type Props = {
    value: Date,
    locale?: string,
    dateStyle?: "full" | "long" | "medium" | "short",
    timeStyle?: "full" | "long" | "medium" | "short"
};

export default function DateFormat({ value, locale = undefined, dateStyle, timeStyle }: Props): ReactNode {
    const [formatted, setFormatted] = useState<string>("");
    const formatter = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }), [locale, dateStyle]);
    useEffect(() => { setFormatted(formatter.format(value)) }, [value, formatter]);
    return (
        <>{formatted}</>
    )
}