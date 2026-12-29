import { savePendingQuestion, setPageContext } from "@/lib/sol-pending";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type CSSProperties, useEffect } from "react";
import { ArrowUpRight, Check, Info, MessageCircle } from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { Button } from "@/components/ui/button";
import { allowedDiscounts, simulateGreen, type ConnectionType } from "@/lib/simulator";
import { whatsappTextUrl, whatsappUrl } from "@/lib/contact";
import { greenRegistrationUrl } from "@/lib/connections";

export const Route = createFileRoute("/simulador")({
  head: () =>
    pageHead(
      "Simulador de economia · Conexão Green",
      "Informe o valor da sua conta de luz e veja uma estimativa ilustrativa da Conexão Green.",
    ),
  component: Simulator,
});

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const SLIDER_MIN = 120;
const SLIDER_MAX = 3000;

function parseNumber(value: string) {
  const text = value.trim();
  if (!text) return NaN;
  // com vírgula: ponto é milhar (1.234,50)
  if (text.includes(",")) return Number(text.replace(/\./g, "").replace(",", "."));
  // sem vírgula: "1.500" é milhar; "0.90" e "300.50" são decimais
  if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(text)) return Number(text.replace(/\./g, ""));
  return Number(text);
}

function Simulator() {
  const [bill, setBill] = useState("300");
  const [tariff, setTariff] = useState("0,90");
  const [connectionType, setConnectionType] = useState<ConnectionType>("monofasica");

  const billNumber = parseNumber(bill);
  const tariffNumber = parseNumber(tariff);

  const estimate = useMemo(() => {
    if (!Number.isFinite(billNumber) || !Number.isFinite(tariffNumber) || tariffNumber <= 0) {
      return { error: "Confira os valores informados." } as const;
    }
    const kwh = billNumber / tariffNumber;
    const options = allowedDiscounts(kwh);
    if (!options.length) {
      return {
        error: `Com esta tarifa de referência, a simulação começa em ${money.format(Math.ceil(tariffNumber * 100))}.`,
      } as const;
    }
    try {
      const basePercent = options[0];
      const maxPercent = options[options.length - 1];
      const base = simulateGreen({
        consumptionKwh: kwh,
        tariffPerKwh: tariffNumber,
        discountPercent: basePercent,
        connectionType,
      });
      const top = simulateGreen({
        consumptionKwh: kwh,
        tariffPerKwh: tariffNumber,
        discountPercent: maxPercent,
        connectionType,
      });
      return { base, top, basePercent, maxPercent } as const;
    } catch (cause) {
      return { error: cause instanceof Error ? cause.message : "Confira os valores informados." } as const;
    }
  }, [billNumber, tariffNumber, connectionType]);

  const solQuestion = `Simulei uma conta de luz de R$ ${bill} por mês. Como funciona o desconto da Conexão Green e como faço o cadastro?`;
  useEffect(() => {
    setPageContext({
      question: solQuestion,
      message: `Olá! Simulei no site uma conta de luz de R$ ${bill} por mês e queria saber mais sobre o desconto da Conexão Green.`,
    });
    return () => setPageContext(null);
  }, [solQuestion, bill]);

  const sliderValue = Math.min(
    SLIDER_MAX,
    Math.max(SLIDER_MIN, Number.isFinite(billNumber) ? billNumber : SLIDER_MIN),
  );
  const fill = ((sliderValue - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;

  return (
    <main className="sim-page page-width">
      <header className="sim-heading">
        <h1>
          Descubra quanto você pode <span className="ig-hl">economizar na conta de luz</span>
        </h1>
        <p>
          A estimativa depende do valor que você informar e das condições da Conexão Green. Leva
          menos de um minuto.
        </p>
      </header>

      <section className="sim-card" aria-label="Valor da conta de luz">
        <label htmlFor="sim-bill" className="sim-label">
          Valor médio da sua conta de luz
        </label>
        <div className="sim-range-row">
          <span>R$ {SLIDER_MIN}</span>
          <input
            type="range"
            className="sim-range"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            step={10}
            value={sliderValue}
            style={{ "--fill": `${fill}%` } as CSSProperties}
            onChange={(event) => setBill(event.target.value)}
            aria-label="Ajustar valor da conta de luz"
          />
          <span>R$ {SLIDER_MAX.toLocaleString("pt-BR")}+</span>
        </div>
        <div className="sim-input-row">
          <span>R$</span>
          <input
            id="sim-bill"
            className="sim-input"
            inputMode="decimal"
            value={bill}
            onChange={(event) => setBill(event.target.value.replace(/[^\d.,]/g, ""))}
          />
          <span>/mês</span>
        </div>

        <details className="sim-advanced">
          <summary>Ajustar premissas (opcional)</summary>
          <label>
            Tarifa hipotética por kWh
            <input
              inputMode="decimal"
              value={tariff}
              onChange={(event) => setTariff(event.target.value.replace(/[^\d.,]/g, ""))}
            />
            <small>Exemplo: 0,90. Não é uma tarifa oficial.</small>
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
        </details>
      </section>

      <section className="sim-result" aria-live="polite">
        <p className="sim-eyebrow">Sua economia estimada</p>
        {"error" in estimate ? (
          <p role="alert" className="sim-error">
            {estimate.error}
          </p>
        ) : (
          <>
            <p className="sim-big">
              {money.format(estimate.base.discountValue)} <small>/mês</small>
            </p>
            <p className="sim-lead">
              O benefício pode chegar a até {estimate.maxPercent}% (
              {money.format(estimate.top.discountValue)}/mês), conforme elegibilidade e condições
              aplicáveis.
            </p>
            <div className="sim-boxes">
              <div>
                <span>12 meses</span>
                <strong>{money.format(estimate.base.discountValue * 12)}</strong>
              </div>
              <div>
                <span>5 anos</span>
                <strong>{money.format(estimate.base.discountValue * 60)}</strong>
              </div>
            </div>
            <Button size="lg" asChild className="w-full">
              <a
                href={whatsappTextUrl(
                  `Olá! Simulei no site: conta de R$ ${bill} por mês, economia estimada de ${money.format(estimate.base.discountValue)}/mês. Queria saber mais sobre a Conexão Green.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> Enviar meu resultado pelo WhatsApp
              </a>
            </Button>
            <p className="sim-note">
              <Info size={14} />
              <span>
                Estimativa ilustrativa com {estimate.basePercent}% de referência sobre o consumo
                acima do mínimo, tarifa hipotética de {tariff} por kWh e valores constantes (sem
                reajuste). O percentual real e o valor final dependem da elegibilidade e aparecem
                somente na proposta.
              </span>
            </p>
          </>
        )}
      </section>

      <ul className="sim-checks">
        <li>
          <Check size={18} /> Sem instalar nada na sua casa
        </li>
        <li>
          <Check size={18} /> Cadastro online pelo link oficial
        </li>
        <li>
          <Check size={18} /> Percentual de referência de 8% a 14%, conforme o consumo
        </li>
        <li>
          <Check size={18} /> A proposta e o contrato sempre prevalecem
        </li>
      </ul>

      <section className="sim-cta">
        <h2>Pronto para continuar?</h2>
        <p>
          Siga para o autoatendimento oficial e faça o seu cadastro. Se preferir, tire as dúvidas
          antes.
        </p>
        <div className="sim-cta__actions">
          <Button size="lg" asChild>
            {greenRegistrationUrl ? (
              <a href={greenRegistrationUrl} target="_blank" rel="noreferrer">
                Ir para o autoatendimento <ArrowUpRight />
              </a>
            ) : (
              <a href={whatsappUrl("Green")} target="_blank" rel="noreferrer">
                Falar com a equipe iGreen <ArrowUpRight />
              </a>
            )}
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link
              to="/sol"
              onClick={() => savePendingQuestion(solQuestion)}
            >
              <MessageCircle /> Tirar dúvidas com a Sol
            </Link>
          </Button>
        </div>
      </section>

      <p className="sim-disclaimer">
        <strong>Não é previsão de conta nem promessa de economia.</strong> Impostos, consumo
        excedente, regras regionais e outras cobranças não entram neste cálculo. Na Green,
        normalmente há cobrança da distribuidora e dos créditos. A disponibilidade e as condições
        precisam ser confirmadas na proposta.
      </p>
    </main>
  );
}
