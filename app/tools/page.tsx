export default function ToolsPage() {
  return (
    <div className="stack-xl">
      <h1 className="title">Tool Guides</h1>
      <p className="lede">Quick primers tailored to the challenge tasks.</p>

      <section className="grid-2">
        <article className="card stack">
          <h3>ChatGPT ? Prompt Engineering</h3>
          <ul className="bullets">
            <li>Use roles: system (context), user (ask), assistant (answer).</li>
            <li>Provide examples and constraints (tone, audience, length).</li>
            <li>Iterate: ask for 3 options, then refine your favorite.</li>
          </ul>
        </article>

        <article className="card stack">
          <h3>Perplexity ? Lightning-Fast Insights</h3>
          <ul className="bullets">
            <li>Ask for source-backed answers and skim citations.</li>
            <li>Use follow-ups to tighten the scope (state, city, dates).</li>
            <li>Export key stats to your Notion library.</li>
          </ul>
        </article>

        <article className="card stack">
          <h3>Notion AI ? Habit Tracker Hack</h3>
          <ul className="bullets">
            <li>Table: Day, Task, Done, Notes, Asset Link.</li>
            <li>Add formula for streak; filter to show today next.</li>
            <li>Use AI to summarize notes into action items.</li>
          </ul>
        </article>

        <article className="card stack">
          <h3>Midjourney ? Marketing Visuals Magic</h3>
          <ul className="bullets">
            <li>Prompt structure: subject ? style ? lighting ? camera ? aspect.</li>
            <li>Keep a seed and style for brand consistency.</li>
            <li>Export high-res; crop variants for ads and banners.</li>
          </ul>
        </article>

        <article className="card stack">
          <h3>Canva ? Infographics & Social</h3>
          <ul className="bullets">
            <li>Start with data hierarchy (big number, 3 bullets).</li>
            <li>Use your brand colors and a simple icon set.</li>
            <li>Create a resizable template for reuse.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
