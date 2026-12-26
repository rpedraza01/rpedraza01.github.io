// What the stops on the hero transit map link to.
//
// Lines: each job in resume.ts (`experience` and `earlier`) has a `color`, and that
// colored line on the map links to that job. There are five lines, one per color.
//
// Stops: the map has eleven stop positions, named below by where they sit.
// Point a stop at a project with `project` (its file name in src/content/projects,
// without .md), or at any page with `href` + `label`.
// Long project title? Add a shorter `label` so it fits the sign under the map.
// Tip: put a project on the line of the job where you built it.

export type MapStop =
  | { at: StopPosition; project: string; label?: string }
  | { at: StopPosition; href: string; label: string };

export type StopPosition =
  | 'hub' // the big interchange in the middle
  | 'orange-west'
  | 'orange-north'
  | 'orange-east'
  | 'teal-west'
  | 'blue-north'
  | 'blue-south'
  | 'blue-end' // last stop on the blue line
  | 'magenta-west' // first stop on the magenta line
  | 'yellow-north' // where the teal and yellow lines meet
  | 'yellow-west';

export const mapStops: MapStop[] = [
  { at: 'hub', href: '#contact', label: "Let's work together" },
  { at: 'orange-west', project: 'mndot-gtfs-feeds', label: 'GTFS feeds for state DOTs' },
  { at: 'orange-north', project: 'zendesk-tool' },
  { at: 'orange-east', href: '/blog/', label: 'The blog' },
  { at: 'teal-west', project: 'ci-pipeline' },
  { at: 'blue-north', project: 'cypress-migration' },
  { at: 'blue-south', project: 'gtfs-timetables' },
  { at: 'blue-end', project: 'gtfs-migration-e2e' },
  { at: 'magenta-west', project: 'gtfs-training-support' },
  { at: 'yellow-north', project: 'muqrakr' },
  { at: 'yellow-west', href: '/photos/', label: 'Film photos' },
];
