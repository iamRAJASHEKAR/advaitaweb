import "./ClientsSection.css";
import { strings } from "../../comms/strings";
import type { ClientLogo } from "../../comms/clients";

type ClientsSectionProps = {
  clients: ClientLogo[];
};

export function ClientsSection({ clients }: ClientsSectionProps) {
  if (clients.length === 0) return null;

  return (
    <section className="shell section clients-section" aria-labelledby="clients-title">
      <div className="section__header">
        <div>
          <p className="eyebrow">{strings.clients.eyebrow}</p>
          <h2 className="section__title" id="clients-title">
            {strings.clients.title}
          </h2>
          <p className="section__body">{strings.clients.body}</p>
        </div>
      </div>

      <ul className="clients-grid">
        {clients.map((client) => (
          <li
            key={client.id}
            className={`clients-item${client.darkPlate ? " clients-item--dark" : ""}`}
          >
            {client.logo ? (
              <>
                <img
                  className="clients-logo"
                  src={client.logo}
                  alt={client.showName ? "" : client.name}
                  loading="lazy"
                  decoding="async"
                />
                {client.showName ? (
                  <span className="clients-name">{client.name}</span>
                ) : null}
              </>
            ) : (
              <span className="clients-wordmark" title={client.name}>
                {client.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
