import { UserDbService } from "./services/user-db.service.js";
import { UserHelperService } from "./services/user-helper.service.js";

export class UserService {
  constructor() {
    this.userDbService = new UserDbService();
    this.userHelperService = new UserHelperService();
  }

  findUserBy = async ({ attribute, value }) =>
    this.userDbService.findUserBy({ attribute, value });

  createUser = async ({ id, name, email, password }) =>
    this.userDbService.createUser({ id, name, email, password });

  toSafeUser = (user, options) =>
    this.userHelperService.toSafeUser(user, options);
}
