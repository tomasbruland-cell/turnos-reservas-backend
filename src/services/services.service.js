function invalid(message) {
  const error = new Error(message);
  error.code = "VALIDATION_ERROR";
  return error;
}

export default class ServicesService {
  constructor(repository) {
    this.repository = repository;
  }

  async getPaginatedServices(query = {}) {
    const {
      category,
      available,
      sortBy = "price",
      order = "asc",
      page = "1",
      limit = "10",
    } = query;

    const filter = {};
    if (category !== undefined) filter.category = String(category).trim();
    if (available !== undefined) {
      if (available !== "true" && available !== "false") {
        throw invalid("available debe ser true o false");
      }
      filter.available = available === "true";
    }

    if (!["price", "name", "duration"].includes(sortBy)) {
      throw invalid("sortBy debe ser price, name o duration");
    }
    if (!["asc", "desc"].includes(order)) {
      throw invalid("order debe ser asc o desc");
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw invalid("page debe ser un entero mayor o igual a 1");
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100) {
      throw invalid("limit debe ser un entero entre 1 y 100");
    }

    const sort = { [sortBy]: order === "asc" ? 1 : -1, _id: 1 };
    const skip = (pageNumber - 1) * limitNumber;

    const { services, total } = await this.repository.getPaginated(
      filter,
      sort,
      skip,
      limitNumber,
    );

    const totalPages = Math.ceil(total / limitNumber);
    const hasPrevPage = pageNumber > 1;
    const hasNextPage = pageNumber < totalPages;
    const prevPage = hasPrevPage ? pageNumber - 1 : null;
    const nextPage = hasNextPage ? pageNumber + 1 : null;

    const link = (target) => {
      const params = new URLSearchParams({
        ...filter,
        sortBy,
        order,
        limit: limitNumber,
        page: target,
      });
      return `/api/services?${params}`;
    };

    return {
      payload: services,
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages,
      hasPrevPage,
      hasNextPage,
      prevPage,
      nextPage,
      prevLink: hasPrevPage ? link(prevPage) : null,
      nextLink: hasNextPage ? link(nextPage) : null,
    };
  }

  getServiceById(id) {
    return this.repository.getById(id);
  }

  addService(data) {
    return this.repository.create(data);
  }

  updateService(id, data) {
    return this.repository.update(id, data);
  }

  deleteService(id) {
    return this.repository.delete(id);
  }
}