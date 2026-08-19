import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

type Service = {
  number: string;
  title: string;
  eyebrow: string;
  copy: string;
  deliverables: readonly string[];
};

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span>{service.number}</span>
        <ArrowUpRight aria-hidden="true" />
      </div>
      <p>{service.eyebrow}</p>
      <h3>{service.title}</h3>
      <p className="service-card-copy">{service.copy}</p>
      <ul>
        {service.deliverables.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <Link href="/contact">Discuss this service</Link>
    </article>
  );
}
