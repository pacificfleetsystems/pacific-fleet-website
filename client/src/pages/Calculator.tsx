import { useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { ArrowRight } from "lucide-react";

export default function Calculator() {
  const [assets, setAssets] = useState(10);
  const [fuelPerAsset, setFuelPerAsset] = useState(800);
  const [idlePercent, setIdlePercent] = useState(30);
  const [fuelPrice, setFuelPrice] = useState(2.2);
  const [avgHourlyRate, setAvgHourlyRate] = useState(150);
  const [contract, setContract] = useState<24 | 36 | 60>(36);

  // Calculations
  const monthlyFuelPerAsset = fuelPerAsset;
  const totalMonthlyFuel = assets * monthlyFuelPerAsset;
  const idleFuelCost = totalMonthlyFuel * (idlePercent / 100);
  const recoverableIdle = idleFuelCost * 0.5; // recover 50% of idle
  const annualFuelSaving = recoverableIdle * 12;

  const maintenanceSaving = assets * 200 * 12; // $200/asset/year from predictive maintenance
  const disputeSaving = assets * 50 * 12; // $50/asset/month from billing disputes

  const totalAnnualSaving = annualFuelSaving + maintenanceSaving + disputeSaving;

  const subscriptionRates: Record<number, number> = { 24: 55, 36: 49, 60: 42 };
  const monthlySubscription = assets * subscriptionRates[contract];
  const annualSubscription = monthlySubscription * 12;

  const netAnnualBenefit = totalAnnualSaving - annualSubscription;
  const roi = annualSubscription > 0 ? ((netAnnualBenefit / annualSubscription) * 100).toFixed(0) : "0";
  const paybackMonths = totalAnnualSaving > 0 ? Math.ceil((annualSubscription / totalAnnualSaving) * 12) : 0;

  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${Math.round(n)}`;

  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ paddingTop: "9rem", paddingBottom: "3rem", background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>ROI Calculator</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1rem" }}>
            What is your fleet<br />
            <span className="pfs-orange-text">costing you right now?</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.75)" }}>
            Adjust the inputs below to see your estimated annual savings from idle time reduction, predictive maintenance, and billing dispute elimination.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="lg:grid-cols-2 grid-cols-1">
            {/* Inputs */}
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "2rem" }}>Your Fleet Details</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {/* Assets */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <label className="pfs-label-text">Number of Assets</label>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--pfs-orange)" }}>{assets}</span>
                  </div>
                  <input type="range" min={1} max={200} value={assets} onChange={(e) => setAssets(+e.target.value)}
                    style={{ width: "100%", accentColor: "var(--pfs-orange)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)", marginTop: "0.25rem" }}>
                    <span>1</span><span>200</span>
                  </div>
                </div>

                {/* Fuel per asset */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <label className="pfs-label-text">Monthly Fuel Cost per Asset (AUD)</label>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--pfs-orange)" }}>${fuelPerAsset}</span>
                  </div>
                  <input type="range" min={100} max={5000} step={50} value={fuelPerAsset} onChange={(e) => setFuelPerAsset(+e.target.value)}
                    style={{ width: "100%", accentColor: "var(--pfs-orange)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)", marginTop: "0.25rem" }}>
                    <span>$100</span><span>$5,000</span>
                  </div>
                </div>

                {/* Idle percent */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <label className="pfs-label-text">Estimated Idle Time (%)</label>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--pfs-orange)" }}>{idlePercent}%</span>
                  </div>
                  <input type="range" min={5} max={60} value={idlePercent} onChange={(e) => setIdlePercent(+e.target.value)}
                    style={{ width: "100%", accentColor: "var(--pfs-orange)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)", marginTop: "0.25rem" }}>
                    <span>5%</span><span>60%</span>
                  </div>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)", marginTop: "0.25rem" }}>
                    Industry average: 25–40%. Most fleets don't know their actual idle rate.
                  </p>
                </div>

                {/* Contract term */}
                <div>
                  <label className="pfs-label-text" style={{ marginBottom: "0.75rem" }}>Contract Term</label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    {([24, 36, 60] as const).map((term) => (
                      <button
                        key={term}
                        onClick={() => setContract(term)}
                        style={{
                          flex: 1,
                          padding: "0.6rem",
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          border: contract === term ? "1.5px solid var(--pfs-orange)" : "1.5px solid rgba(255,255,255,0.15)",
                          background: contract === term ? "rgba(232,80,26,0.1)" : "transparent",
                          color: contract === term ? "var(--pfs-orange)" : "rgba(245,242,236,0.65)",
                          borderRadius: "2px",
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {term} months
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "2rem" }}>Your Estimated ROI</h2>

              {/* Big ROI number */}
              <div className="pfs-card" style={{ padding: "2rem", marginBottom: "1.25rem", textAlign: "center", border: "1px solid rgba(232,80,26,0.3)" }}>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "0.5rem" }}>
                  Estimated Annual ROI
                </div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "5rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>
                  {roi}%
                </div>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.6)", marginTop: "0.5rem" }}>
                  Estimated payback: {paybackMonths} months
                </div>
              </div>

              {/* Breakdown */}
              <div className="pfs-card" style={{ padding: "1.5rem", marginBottom: "1.25rem" }}>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1rem" }}>
                  Annual Savings Breakdown
                </p>
                {[
                  { label: "Fuel savings (50% idle reduction)", value: annualFuelSaving },
                  { label: "Maintenance savings (predictive)", value: maintenanceSaving },
                  { label: "Billing dispute elimination", value: disputeSaving },
                ].map((row) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.7)" }}>{row.label}</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--pfs-white)" }}>{fmt(row.value)}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0 0" }}>
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--pfs-white)" }}>Total Annual Savings</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "var(--pfs-orange)" }}>{fmt(totalAnnualSaving)}</span>
                </div>
              </div>

              {/* Cost */}
              <div className="pfs-card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1rem" }}>
                  Platform Cost ({contract}-month contract)
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.7)" }}>Monthly subscription ({assets} assets × ${subscriptionRates[contract]})</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--pfs-white)" }}>{fmt(monthlySubscription)}/mo</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0 0" }}>
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--pfs-white)" }}>Annual platform cost</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "rgba(245,242,236,0.7)" }}>{fmt(annualSubscription)}</span>
                </div>
              </div>

              <div style={{ background: "rgba(232,80,26,0.08)", border: "1px solid rgba(232,80,26,0.2)", borderRadius: "2px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.7)", lineHeight: 1.5 }}>
                  <strong style={{ color: "var(--pfs-orange)" }}>Disclaimer:</strong> These calculations are estimates based on industry averages and your inputs. Actual results will vary. Contact us for a detailed analysis of your specific fleet.
                </p>
              </div>

              <Link href="/quote" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Get a Fixed Quote for {assets} Assets <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
