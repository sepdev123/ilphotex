const toneClasses = {
    navy: 'metric-card--navy',
    blue: 'metric-card--blue',
    green: 'metric-card--green',
    amber: 'metric-card--amber',
    red: 'metric-card--red',
};

export default function MetricCard({ label, value, icon: Icon, tone = 'blue', detail }) {
    return (
        <article className={`metric-card ${toneClasses[tone] || toneClasses.blue}`}>
            <div className="metric-card__top">
                <p className="metric-card__label">{label}</p>
                {Icon && <span className="metric-card__icon"><Icon size={18} /></span>}
            </div>
            <p className="metric-card__value">{value ?? 0}</p>
            {detail && <p className="metric-card__detail">{detail}</p>}
        </article>
    );
}