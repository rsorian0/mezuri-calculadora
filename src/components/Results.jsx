import { brl, brl0, pct, plural, fmtP } from '../lib/calc.js'
import { Kpi, Line, MarginPill, RevenueBar } from './Breakdown.jsx'
import Step from './Step.jsx'

export default function Results({ s, r }) {
  const fees = r.fee + r.ops + r.tax + r.coop
  const feeDesc = [r.payPct > 0 && fmtP(r.payPct), r.payFix > 0 && brl(r.payFix) + ' por cobrança'].filter(Boolean).join(' + ')
  return (
    <div className="card">
      <Step
        n={2}
        title={r.annual ? 'Resultado por escritório · plano anual' : 'Resultado por escritório'}
        aside={<MarginPill value={r.margin} positive={r.pro >= 0} />}
      />
      <div className="kpis">
        <Kpi k="Receita" v={brl(r.price)} d="por mês" />
        <Kpi k="Custos" v={brl(r.cost)} d={`${brl(r.fixShare)} de custo fixo`} />
        <Kpi k="Lucro" v={brl(r.pro)} d="por mês" highlight />
        <Kpi k="Lucro em 12 meses" v={brl0(r.pro * 12)} d={`receita de ${brl0(r.price * 12)}`} />
      </div>
      <RevenueBar fix={r.fixShare} varc={r.sto} fees={fees} pro={r.pro} total={Math.max(r.price, r.cost)} fixLabel="Custo fixo" />
      <details className="details">
        <summary>Detalhamento do cálculo</summary>
        <div className="details-body">
          <Line label={`Plano base (até ${s.inc} usuários, ${s.gbInc} GB)`} value={brl(s.p)} />
          {r.extras > 0 && <Line label={`Usuários extras (${r.extras} × ${brl(s.ex)})`} value={brl(r.extras * s.ex)} />}
          {r.gb > 0 && <Line label={`Armazenamento extra (${r.gb} GB × ${brl(s.gbPrice)})`} value={brl(r.gbValue)} />}
          {r.annual && r.discount > 0 && <Line label={`Desconto do plano anual (${fmtP(s.disc)})`} value={brl(r.discount)} minus />}
          <Line label={`Storage (${s.gbInc + r.gb} GB)`} value={brl(r.sto)} minus />
          <Line label={`Taxa Asaas (${s.payM.label.replace(' · ', ', ')}${s.payM.ant ? (s.feeAnt > 0 ? `, antecipado (${fmtP(s.feeAnt)} a.m.)` : ', recebe em 32 dias') : ''}: ${feeDesc}${r.annual ? ', cobrança anual' : ''})`} value={brl(r.fee)} minus />
          {r.ops > 0 && <Line label={`${[s.nf > 0 && `Nota fiscal (${brl(s.nf)})`, s.notif > 0 && `Notificações (${brl(s.notif)})`].filter(Boolean).join(' e ')} por cobrança`} value={brl(r.ops)} minus />}
          <Line label={`Impostos (ISS ${fmtP(s.iss)} + PIS ${fmtP(s.pis)} + COFINS ${fmtP(s.cofins)})`} value={brl(r.tax)} minus />
          {s.coop > 0 && <Line label={`Cooperativa (${fmtP(s.coop)})`} value={brl(r.coop)} minus />}
          <Line label="Contribuição (antes do custo fixo)" value={brl(r.contrib)} className="sep" />
          <Line label="Custo fixo total (domínio + servidor + e-mail)" value={brl(s.fix)} className="note" />
          <Line label={`Parcela por cliente (${brl(s.fix)} ÷ ${plural(s.share, 'cliente', 'clientes')})`} value={brl(r.fixShare)} minus />
          <div className="line total">
            <span className="l">Lucro do escritório</span>
            <span>{brl(r.pro)} · {pct(r.margin)}</span>
          </div>
          <Line label="Ponto de equilíbrio do custo fixo" value={r.breakeven ? plural(r.breakeven, 'cliente', 'clientes') : 'sem retorno'} className="note" />
        </div>
      </details>
    </div>
  )
}
