import groups from './service-directory-data.json';
import style from './unified-directory.module.css';
export default function UnifiedServicesDirectory(){return <section className={style.directory} data-service-directory="complete" id="service-directory" aria-labelledby="all-service-options-heading">
<span aria-hidden="true" id="services" /><span aria-hidden="true" id="service-collection" /><span aria-hidden="true" id="mapped-service-catalog" />
<h2 id="all-service-options-heading">Explore our services</h2>
{groups.length>1&&<nav className={style.jump} aria-label="Service categories">{groups.map((g,i)=><a key={g.name} href={'#service-category-'+i}>{g.name}</a>)}</nav>}
{groups.map((g,i)=><div key={g.name} id={'service-category-'+i}>{groups.length>1&&<h3>{g.name}</h3>}<div className={style.grid}>{g.items.map(s=><a className={style.card} key={s.path} href={s.path}><img src={s.image} alt="" width="216" height="160" loading="lazy"/><strong>{s.title}</strong></a>)}</div></div>)}</section>}
