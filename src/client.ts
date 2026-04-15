import { TodoistApi } from "@doist/todoist-api-typescript";
import { getApiToken } from "./config.ts";

let _client: TodoistApi | undefined;

export function getClient(): TodoistApi {
  if (!_client) {
    _client = new TodoistApi(getApiToken());
  }
  return _client;
}
