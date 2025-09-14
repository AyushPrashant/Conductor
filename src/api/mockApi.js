import { organizationApplications, eventApplications } from "./mockData";

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchOrganizationApplications = async () => {
  await delay();
  return [...organizationApplications];
};

export const approveOrganization = async (id) => {
  await delay();
  const app = organizationApplications.find(app => app.id === id);
  if (app) app.application_status = "approved";
  return app;
};

export const rejectOrganization = async (id, reason) => {
  await delay();
  const app = organizationApplications.find(app => app.id === id);
  if (app) {
    app.application_status = "rejected";
    app.comments.push({
      author_username: "admin",
      content: reason,
      created_at: new Date().toISOString()
    });
  }
  return app;
};

export const addOrganizationComment = async (id, comment) => {
  await delay();
  const app = organizationApplications.find(app => app.id === id);
  if (app) {
    app.comments.push({
      author_username: "admin",
      content: comment,
      created_at: new Date().toISOString()
    });
  }
  return app;
};

export const uploadOrganizationFile = async (id, filename) => {
  await delay();
  const app = organizationApplications.find(app => app.id === id);
  if (app) {
    app.file_names.push(filename);
  }
  return filename;
};

export const downloadOrganizationFile = async (id, filename) => {
  await delay();
  return `File content of ${filename}`;
};

export const fetchEventApplications = async () => {
  await delay();
  return [...eventApplications];
};

export const approveEvent = async (id) => {
  await delay();
  const app = eventApplications.find(app => app.id === id);
  if (app) app.application_status = "approved";
  return app;
};

export const rejectEvent = async (id, reason) => {
  await delay();
  const app = eventApplications.find(app => app.id === id);
  if (app) {
    app.application_status = "rejected";
    app.comments.push({
      author_username: "admin",
      content: reason,
      created_at: new Date().toISOString()
    });
  }
  return app;
};

export const addEventComment = async (id, comment) => {
  await delay();
  const app = eventApplications.find(app => app.id === id);
  if (app) {
    app.comments.push({
      author_username: "admin",
      content: comment,
      created_at: new Date().toISOString()
    });
  }
  return app;
};

export const uploadEventFile = async (id, filename) => {
  await delay();
  const app = eventApplications.find(app => app.id === id);
  if (app) {
    app.file_names.push(filename);
  }
  return filename;
};

export const downloadEventFile = async (id, filename) => {
  await delay();
  return `File content of ${filename}`;
};
