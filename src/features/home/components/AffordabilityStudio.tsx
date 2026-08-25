import { useMemo, useState } from "react";

import type { HomeContent } from "../types";

type AffordabilityContent = HomeContent["affordability"];

interface AffordabilityStudioProps {
  content: AffordabilityContent;
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function AffordabilityStudio({ content }: AffordabilityStudioProps) {
  const [homePrice, setHomePrice] = useState(content.defaultPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(content.defaultDownPayment);

  const estimate = useMemo(() => {
    const downPayment = homePrice * (downPaymentPercent / 100);
    const loanAmount = homePrice - downPayment;
    const monthlyRate = content.interestRate / 100 / 12;
    const numberOfPayments = content.termYears * 12;
    const principalAndInterest = monthlyRate === 0
      ? loanAmount / numberOfPayments
      : loanAmount * (
        monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)
      ) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    const propertyTax = homePrice * (content.propertyTaxRate / 100) / 12;
    const insurance = homePrice * (content.insuranceRate / 100) / 12;
    const total = principalAndInterest + propertyTax + insurance + content.monthlyHoa;

    return {
      downPayment,
      loanAmount,
      principalAndInterest,
      propertyTax,
      insurance,
      total,
    };
  }, [content, downPaymentPercent, homePrice]);

  const costItems = [
    { label: "Principal + interest", value: estimate.principalAndInterest, tone: "brand" },
    { label: "Property tax", value: estimate.propertyTax, tone: "coral" },
    { label: "Insurance", value: estimate.insurance, tone: "ink" },
    { label: "HOA estimate", value: content.monthlyHoa, tone: "muted" },
  ];

  return (
    <section className="affordability" aria-labelledby="affordability-title">
      <header className="affordability__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="affordability-title">{content.heading}</h2>
        </div>
        <p>{content.description}</p>
      </header>

      <div className="numbers-room">
        <div className="numbers-room__controls">
          <div className="numbers-room__estimate" aria-live="polite">
            <span>Illustrative monthly cost</span>
            <strong>{currency.format(estimate.total)}</strong>
            <small>per month / before utilities</small>
          </div>

          <div className="number-control">
            <div>
              <label htmlFor="home-price">Home price</label>
              <output htmlFor="home-price">{currency.format(homePrice)}</output>
            </div>
            <input
              id="home-price"
              type="range"
              min={content.minimumPrice}
              max={content.maximumPrice}
              step={content.priceStep}
              value={homePrice}
              onChange={(event) => setHomePrice(Number(event.target.value))}
            />
            <div className="number-control__limits">
              <span>{currency.format(content.minimumPrice)}</span>
              <span>{currency.format(content.maximumPrice)}</span>
            </div>
          </div>

          <div className="number-control">
            <div>
              <label htmlFor="down-payment">Down payment</label>
              <output htmlFor="down-payment">
                {downPaymentPercent}% <small>/ {currency.format(estimate.downPayment)}</small>
              </output>
            </div>
            <input
              id="down-payment"
              type="range"
              min={content.minimumDownPayment}
              max={content.maximumDownPayment}
              step="1"
              value={downPaymentPercent}
              onChange={(event) => setDownPaymentPercent(Number(event.target.value))}
            />
            <div className="number-control__limits">
              <span>{content.minimumDownPayment}%</span>
              <span>{content.maximumDownPayment}%</span>
            </div>
          </div>

          <div className="numbers-room__presets" aria-label="Down payment presets">
            <span>Try a position</span>
            {[15, 25, 35].map((preset) => (
              <button
                type="button"
                data-active={downPaymentPercent === preset}
                key={preset}
                onClick={() => setDownPaymentPercent(preset)}
              >
                {preset}% down
              </button>
            ))}
          </div>
        </div>

        <div className="numbers-room__portrait">
          <div className="cost-portrait__head">
            <div><span>Cost portrait</span><strong>Where the month goes</strong></div>
            <span>OA / estimate 01</span>
          </div>

          <div className="cost-portrait__bar" aria-hidden="true">
            {costItems.map((item) => (
              <span
                data-tone={item.tone}
                key={item.label}
                style={{ width: `${(item.value / estimate.total) * 100}%` }}
              />
            ))}
          </div>

          <dl className="cost-portrait__breakdown">
            {costItems.map((item, index) => (
              <div key={item.label}>
                <dt><span data-tone={item.tone} />{item.label}</dt>
                <dd>{currency.format(item.value)}<small>/ mo</small></dd>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </dl>

          <dl className="cost-portrait__facts">
            <div><dt>Estimated loan</dt><dd>{currency.format(estimate.loanAmount)}</dd></div>
            <div><dt>Sample rate</dt><dd>{content.interestRate}%</dd></div>
            <div><dt>Term</dt><dd>{content.termYears} years</dd></div>
            <div><dt>Cash position</dt><dd>{currency.format(estimate.downPayment)}</dd></div>
          </dl>

          <div className="cost-portrait__actions">
            <p>{content.disclaimer}</p>
            <div>
              <a href={`/residences?maxPrice=${homePrice}`}>See homes near this number <span aria-hidden="true">↗</span></a>
              <a href="/contact">Talk through the numbers</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AffordabilityStudio;
