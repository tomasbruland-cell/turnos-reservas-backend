export default class ServicesRepository {
  constructor(dao) {
    this.dao = dao;
  }

  getPaginated(filter, sort, skip, limit) {
    return this.dao.getPaginated(filter, sort, skip, limit);
  }

  getById(id) {
    return this.dao.getById(id);
  }

  create(data) {
    return this.dao.create(data);
  }

  update(id, data) {
    return this.dao.update(id, data);
  }

  delete(id) {
    return this.dao.delete(id);
  }
}