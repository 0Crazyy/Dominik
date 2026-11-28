// /special/<page>/<id>/<name>: a community team's own address. See server/team-page.js
import { teamPage } from "../../server/team-page.js";

export const onRequestGet = teamPage;
