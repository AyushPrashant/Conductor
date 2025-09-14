export const organizationApplications = Array.from({ length: 30 }, (_, i) => ({
  id: `org-${i + 1}`,
  submitted_by_username: `user${i + 1}`,
  submitted_at: `2025-09-${(10 + (i % 20)).toString().padStart(2, '0')}T${(8 + (i % 10)).toString().padStart(2, '0')}:00:00`,
  application_status: ["pending", "approved", "rejected"][i % 3],
  processed_by_user_name: i % 3 === 0 ? null : `admin${i % 5}`,
  processed_at: i % 3 === 0 ? null : `2025-09-${(12 + (i % 15)).toString().padStart(2, '0')}T12:00:00`,
  comments: i % 4 === 0 ? [
    {
      author_username: `commenter${i % 5}`,
      content: "Please upload required documents.",
      created_at: `2025-09-${(11 + (i % 10)).toString().padStart(2, '0')}T13:00:00`
    }
  ] : [],
  application_form: null,
  application_form_response: JSON.stringify({
    name: `Organization ${i + 1}`,
    description: `This is a description for organization ${i + 1}.`,
    email: `contact${i + 1}@example.org`,
    tags: ["tag1", "tag2"],
    website_url: `https://organization${i + 1}.org`,
    locations: ["New York", "California", "Texas"][i % 3]
  }),
  file_names: i % 2 === 0 ? [`file${i + 1}.pdf`] : []
}));


export const eventApplications = [
  {
    id: "event-1",
    submitted_by_username: "david",
    submitted_at: "2025-09-09T11:00:00",
    application_status: "pending",
    processed_by_user_name: null,
    processed_at: null,
    comments: [],
    application_form: null,
    application_form_response: JSON.stringify({
      full_name: "David Lee",
      email: "david@example.com",
      attending_days: ["Day 1", "Day 2"]
    }),
    file_names: ["agenda.pdf"]
  },
  {
    id: "event-2",
    submitted_by_username: "emma",
    submitted_at: "2025-09-12T09:20:00",
    application_status: "pending",
    processed_by_user_name: null,
    processed_at: null,
    comments: [
      {
        author_username: "frank",
        content: "Please update your registration details.",
        created_at: "2025-09-12T10:00:00"
      }
    ],
    application_form: null,
    application_form_response: JSON.stringify({
      full_name: "Emma Watson",
      email: "emma@example.com",
      attending_days: ["Day 1"]
    }),
    file_names: []
  }
];
