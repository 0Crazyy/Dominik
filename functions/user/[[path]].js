// /user/<Discord id>/<name>: a user's page. See server/user-page.js
import { userPage } from "../../server/user-page.js";

export const onRequestGet = userPage;
