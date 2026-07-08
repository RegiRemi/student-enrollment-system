import { CommonMessages } from "./messages";

export class messageHelper {
    public routeNotFoundMessage = (url:string) => {
    return `${CommonMessages.ROUTE_NOT_FOUND}: ${url}`;
};
}
