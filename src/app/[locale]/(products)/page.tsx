import DateFormat from "@/components/data/date-format/DateFormat";
import Topbar from "@/components/data/topbar/Topbar";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { ReactNode } from "react";
import { BsFillTrash3Fill } from "react-icons/bs";

// DEMO
const filters = [
  {
    name: "filter-1",
    label: "filter-1",
    value: "some value"
  },
  {
    name: "filter-2",
    label: "filter-2",
  }
];

const products = [
  {
    healthy: true,
    status: "free",
    image: "/laptop.png",
    name: "Laptop",
    model: "SM-525352FS",
    dateFrom: new Date(),
    dateTo: new Date(),
    quality: "new",
    price: ["1200 UAH", "300 USD"],
    group: "group",
    owner: "owner",
    updated: new Date()
  },
  {
    healthy: false,
    status: "repairing",
    image: "/laptop.png",
    name: "Laptop",
    model: "SM-525352FS",
    dateFrom: new Date(),
    dateTo: new Date(),
    quality: "new",
    price: ["1200 UAH", "300 USD"],
    group: "group",
    owner: "owner",
    updated: new Date()
  },
  {
    healthy: true,
    status: "free",
    image: "/laptop.png",
    name: "Laptop",
    model: "SM-525352FS",
    dateFrom: new Date(),
    dateTo: new Date(),
    quality: "used",
    price: ["1200 UAH", "300 USD"],
    group: "group",
    owner: "owner",
    order: "some super really long value out there",
    updated: new Date()
  },
  {
    healthy: true,
    status: "free",
    image: "/laptop.png",
    name: "Laptop",
    model: "SM-525352FS",
    dateFrom: new Date(),
    dateTo: new Date(),
    quality: "new",
    price: ["1200 UAH", "300 USD"],
    group: "some super really long value out there",
    order: "order",
    updated: new Date()
  },
  {
    healthy: true,
    status: "free",
    image: "/laptop.png",
    name: "Laptop",
    model: "SM-525352FS",
    dateFrom: new Date(),
    dateTo: new Date(),
    quality: "new",
    price: ["1200 UAH", "300 USD"],
    owner: "owner",
    order: "order",
    updated: new Date()
  }
]

type Product = typeof products[number];

const getProducts = async () => products;

export default async function Products(): Promise<ReactNode> {
  const tg = await getTranslations("Global");
  const t = await getTranslations("Products");
  const locale = await getLocale();
  const products: Product[] = await getProducts();
  return (
    <div className="max-w-250 flex flex-col gap-8">
      <Topbar namespace={"Products"} title={tg("products")} add="/" count={20} filters={filters}/>
      <div className="overflow-x-auto">
        <table className="-records">
          <thead>
            <tr>
              <th></th>
              <th></th>
              <th>{t("picture")}</th>
              <th>{t("status")}</th>
              <th>{t("guarantee")}</th>
              <th>{t("quality")}</th>
              <th>{t("price")}</th>
              <th>{t("group")}</th>
              <th>{t("owner")}</th>
              <th>{t("order")}</th>
              <th>{t("last-update")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((item: Product, index: number) => (
              <tr key={index}>
                <td>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-label={t("status")}>
                    <circle cy="4" cx="4" r="4" fill={item.healthy ? "var(--color-accent-600)" : "var(--color-gray-600)"} />
                  </svg>
                </td>
                <td>
                  <Image className="min-w-fit" src={item.image} alt={item.model} height={32} width={32} />
                </td>
                <td>
                  <div className="content">{item.name}</div>
                  <div className="sub">{item.model}</div>
                </td>
                <td className={item.healthy ? "var(--color-accent-600)" : ""}>
                  {item.status}
                </td>
                <td>
                  <span className="sub lowercase">{tg("from")}: </span>
                  <DateFormat locale={locale} value={item.dateFrom}/>
                  <br/>
                  <span className="sub lowercase">{tg("to")}: </span>
                  <DateFormat locale={locale} value={item.dateTo}/>
                </td>
                <td>
                  {t(`quality-${item.quality}`)}
                </td>
                <td>
                  {item.price[0]}
                  <div className="sub">{item.price[1]}</div>
                </td>
                <td>
                  {item.group ? <span className="content">{item.group}</span> : "-"}
                </td>
                <td>
                  {item.owner ? <span className="content">{item.owner}</span> : "-"}
                </td>
                <td>
                  {item.order ? <span className="content">{item.order}</span> : "-"}
                </td>
                <td>
                  <DateFormat locale={locale} value={item.updated}/>
                  <div className="sub"><DateFormat locale={locale} value={item.updated} timeStyle="short"/></div>
                </td>
                <td>
                  <BsFillTrash3Fill />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
