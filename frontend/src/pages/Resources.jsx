import PublicPage from "../components/layout/PublicPage";

const RESOURCES = [
  {
    title: "DSA",
    links: [
      ["takeUforward", "https://takeuforward.org"],
      ["LeetCode", "https://leetcode.com"],
    ],
  },
  {
    title: "Web Development",
    links: [
      ["MDN Web Docs", "https://developer.mozilla.org"],
      ["React Learn", "https://react.dev/learn"],
    ],
  },
  {
    title: "System Design",
    links: [["System Design Primer", "https://github.com/donnemartin/system-design-primer"]],
  },
  {
    title: "Aptitude",
    links: [["IndiaBIX", "https://www.indiabix.com"]],
  },
];

export default function Resources() {
  return (
    <PublicPage title="Resources" subtitle="Placement ki tayari ke liye useful links.">
      {RESOURCES.map((group) => (
        <div className="pp-card" key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.links.map(([name, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </PublicPage>
  );
}