// components/user-item.ts
import { JSX, Component } from "htmel";

@Component({
  tag: "top-bar",
  shadow: true,
  styleUrl: "../components/topbar.css",
})
export class Topbar extends HTMLElement {
  render() {
    return (
      <div className="topbar">
        <a href="/powhatan">Home</a>
        <a href="/powhatan/game">Video Game</a>
        <a href="/powhatan/japan">Japan</a>
        <a href="/powhatan/movie">Movie</a>
        <a href="https://encyclopediavirginia.org/primary-documents/the-huskanaw-ritual-an-excerpt-from-the-history-of-virginia-by-robert-beverley-1722/">Huskanaw</a>
        <a href="https://docsouth.unc.edu/southlit/jefferson/jefferson.html">Notes on the State of Virginia (1781)</a>
        <a href="https://docsouth.unc.edu/southlit/smith/smith.html">The Generall Historie of Virginia, New-England, and the Summer Isles(1584 - 1624)</a>
        <a href="https://docsouth.unc.edu/southlit/beverley/beverley.html">The History and Present State of Virginia, In Four Parts. (1673-1722)</a>
      </div>
    );
  }
}

export default Topbar;
