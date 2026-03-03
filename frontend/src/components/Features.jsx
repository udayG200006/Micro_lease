const featureItems = [
  {
    title: 'Fast onboarding',
    description: 'Submit documents once and unlock approved partners in minutes.'
  },
  {
    title: 'Transparent pricing',
    description: 'No hidden fees — all rental and service terms are upfront.'
  },
  {
    title: 'Smart renewals',
    description: 'Adjust lease terms or extend contracts with one click.'
  }
];

function Features() {
  return (
    <section id="features" className="container features">
      {featureItems.map((item) => (
        <article key={item.title} className="feature-card">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </section>
  );
}

export default Features;
