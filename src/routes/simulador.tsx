import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { Button } from "@/components/ui/button";
import { allowedDiscounts, simulateGreen, type ConnectionType } from "@/lib/simulator";
import { whatsappUrl } from "@/lib/contact";

export const Route = createFileRoute("/simulador")({
  head: () =>
    pageHead(
      "Simulador ilustrativo da Conexão Green",
      "Faça uma conta ilustrativa com seu consumo, tarifa e um percentual de referência da Conexão Green.",
    ),
  component: Simulator,
});

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

function parseNumber(value: string) {
  return Number(value.replace(/\./g, "").replace(",", "."));
}

function Simulator() {
  const [consumption, setConsumption] = useState("500");
  const [tariff, setTariff] = useState("0,90");
  const [discount, setDiscount] = useState(10);
  const [connectionType, setConnectionType] = useState<ConnectionType>("monofasica");
  const [result, setResult] = useState<ReturnType<typeof simulateGreen> | null>(null);
  const [error, setError] = useState("");
  const consumptionNumber = parseNumber(consumption);
  const discounts = allowedDiscounts(consumptionNumber);

  function calculate(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      setResult(
        simulateGreen({
          consumptionKwh: consumptionNumber,
          tariffPerKwh: parseNumber(tariff),
          discountPercent: discount,
          connectionType,
        }),
      );
    } catch (cause) {
      setResult(null);
      setError(cause instanceof Error ? cause.message : "Confira os valores informados.");
    }
  }

  return (
    <main className="content-page page-width">
      <div className="feature-heading">
        <div className="eyebrow text-primary">
          <Calculator /> Simulação ilustrativa
        </div>
        <h1>Entenda a conta antes de decidir.</h1>
        <p>
          Use valores hipotéticos ou dados da sua conta. Esta ferramenta apenas demonstra a
          matemática das referências da Conexão Green; ela não consulta sua distribuidora nem gera proposta.
        </p>
      </div>
      <div className="simulator-layout">
        <form className="simulator-form" onSubmit={calculate}>
          <label>
            Consumo mensal em kWh
            <input
              inputMode="numeric"
              value={consumption}
              onChange={(event) => setConsumption(event.target.value)}
              aria-describedby="consumption-help"
              required
            />
            <small id="consumption-help">Exemplo: 500</small>
          </label>
          <label>
            Tarifa hipotética por kWh
            <input
              inputMode="decimal"
              value={tariff}
              onChange={(event) => setTariff(event.target.value)}
              aria-describedby="tariff-help"
              required
            />
            <small id="tariff-help">Exemplo: 0,90. Não é uma tarifa oficial.</small>
          </label>
          <label>
            Tipo de ligação
            <select
              value={connectionType}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "monofasica" || value === "bifasica" || value === "trifasica")
                  setConnectionType(value);
              }}
            >
              <option value="monofasica">Monofásica · mínimo de 30 kWh</option>
              <option value="bifasica">Bifásica · mínimo de 50 kWh</option>
              <option value="trifasica">Trifásica · mínimo de 100 kWh</option>
            </select>
          </label>
          <label>
            Percentual de referência
            <select value={discount} onChange={(event) => setDiscount(Number(event.target.value))}>
              {(discounts.length ? discounts : [8, 10, 12, 14]).map((value) => (
                <option key={value} value={value}>
                  {value}%
                </option>
              ))}
            </select>
            <small>O percentual real somente aparece na proposta.</small>
          </label>
          <Button type="submit" size="lg">
            Calcular exemplo
          </Button>
          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
        </form>
        <section className="simulation-result" aria-live="polite">
          {result ? (
            <>
              <span className="eyebrow text-primary">Resultado ilustrativo</span>
              <h2>{money.format(result.discountValue)}</h2>
              <p className="result-label">de diferença matemática sobre os créditos considerados</p>
              <dl>
                <div>
                  <dt>Consumo fora do mínimo</dt>
                  <dd>{number.format(result.eligibleKwh)} kWh</dd>
                </div>
                <div>
                  <dt>Valor de referência dos créditos</dt>
                  <dd>{money.format(result.creditValue)}</dd>
                </div>
                <div>
                  <dt>Créditos após o percentual</dt>
                  <dd>{money.format(result.discountedCreditValue)}</dd>
                </div>
                <div>
                  <dt>Parcela mínima ilustrativa da distribuidora</dt>
                  <dd>{money.format(result.minimumValue)}</dd>
                </div>
                <div>
                  <dt>Soma ilustrativa dessas duas parcelas</dt>
                  <dd>{money.format(result.illustrativeTotal)}</dd>
                </div>
              </dl>
              <p className="formula">
                Fórmula: (consumo − mínimo) × tarifa × percentual = diferença ilustrativa dos
                créditos.
              </p>
            </>
          ) : (
            <>
              <Calculator className="result-icon" />
              <h2>Seu exemplo aparece aqui.</h2>
              <p>Preencha os valores e calcule para ver cada parcela e a fórmula utilizada.</p>
            </>
          )}
        </section>
      </div>
      <div className="simulation-warning">
        <strong>Não é previsão de conta nem promessa de economia.</strong>
        <p>
          Impostos, consumo excedente, regras regionais e outras cobranças não entram neste cálculo.
          Na Conexão Green, normalmente há cobrança da distribuidora e dos créditos. A disponibilidade e as
          condições precisam ser confirmadas na proposta.
        </p>
      </div>
      <div className="feature-actions">
        <Button asChild>
          <Link to="/sol">Pedir à Sol uma explicação deste cálculo</Link>
        </Button>
        <Button variant="outline" asChild>
          <a href={whatsappUrl("Green")} target="_blank" rel="noreferrer">
            <MessageCircle /> Confirmar minha proposta
          </a>
        </Button>
      </div>
    </main>
  );
}
