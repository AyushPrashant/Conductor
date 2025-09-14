import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchOrganizationApplications, approveOrganization, rejectOrganization, addOrganizationComment, uploadOrganizationFile, downloadOrganizationFile } from "../api/mockApi";
import ApplicationDetails from "../components/ApplicationDetails";

const ViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);

  useEffect(() => {
    fetchOrganizationApplications()
      .then((apps) => {
        const app = apps.find((a) => a.id === id);
        setApplication(app);
      });
  }, [id]);

  const refresh = () => {
    fetchOrganizationApplications()
      .then((apps) => {
        const app = apps.find((a) => a.id === id);
        setApplication(app);
      });
  };

  if (!application) return <div>Loading...</div>;

  return (
    <ApplicationDetails
      application={application}
      onApprove={() => {
        alert("Application approved!");
        approveOrganization(id).then(refresh);
      }}
      onReject={(reason) => rejectOrganization(id, reason).then(refresh)}
      onAddComment={(comment) => addOrganizationComment(id, comment).then(refresh)}
      onUploadFile={(file) => uploadOrganizationFile(id, file.name).then(refresh)}
      onDownloadFile={(filename) => downloadOrganizationFile(id, filename).then(content => {
        const blob = new Blob([content], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
      })}
    />
  );
};

export default ViewPage;
