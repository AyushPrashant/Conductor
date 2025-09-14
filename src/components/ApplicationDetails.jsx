import { useState } from "react";
import {
  Box,
  Button,
  Container,
  FormField,
  Input,
  SpaceBetween,
  StatusIndicator,
  Tabs,
  Header
} from "@cloudscape-design/components";

const ApplicationDetails = ({
  application,
  onApprove,
  onReject,
  onAddComment,
  onUploadFile,
  onDownloadFile
}) => {
  const [commentText, setCommentText] = useState("");
  const [file, setFile] = useState(null);
  const [activeTabId, setActiveTabId] = useState("form");

  const formResponse = JSON.parse(application.application_form_response);

  const handleAddComment = () => {
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText("");
    }
  };

  const handleUpload = () => {
    if (file) {
      onUploadFile(file);
      setFile(null);
    }
  };

  return (
    <Container>
      <Box padding="l" textAlign="center">
        <Header variant="h1">Application Details</Header>
      </Box>

      <SpaceBetween size="l" direction="vertical">
        <Box border="bordered" borderRadius="s" padding="l" backgroundColor="white" boxShadow="xs">
          <Header variant="h2">Basic Information</Header>
          <SpaceBetween size="m" direction="vertical">
            <div><strong>ID:</strong> {application.id}</div>
            <div><strong>Submitted By:</strong> {application.submitted_by_username}</div>
            <div><strong>Submitted At:</strong> {application.submitted_at}</div>
            <div>
              <strong>Status:</strong>{" "}
              <StatusIndicator type={application.application_status}>
                {application.application_status}
              </StatusIndicator>
            </div>
          </SpaceBetween>
          <Box display="flex" justifyContent="flex-end" gap="s" margin={{ top: "m" }}>
            <Button variant="primary" onClick={onApprove}>Approve</Button>
            <Button
              variant="link"
              onClick={() => {
                const reason = prompt("Enter reason for rejection:");
                if (reason) {
                  onReject(reason);
                }
              }}
            >
              Reject
            </Button>
          </Box>
        </Box>

        <Tabs
          activeTabId={activeTabId}
          onChange={({ detail }) => setActiveTabId(detail.activeTabId)}
          tabs={[
            { label: "Form Response", id: "form" },
            { label: "Comments", id: "comments" },
            { label: "Files", id: "files" }
          ]}
        />

        {activeTabId === "form" && (
          <Box border="bordered" borderRadius="s" padding="l" backgroundColor="white" boxShadow="xs">
            <Header variant="h2">Form Response</Header>
            <SpaceBetween size="m" direction="vertical">
              {Object.entries(formResponse).map(([key, value]) => (
                <FormField key={key} label={key}>
                  <Input value={Array.isArray(value) ? value.join(", ") : value} readOnly />
                </FormField>
              ))}
            </SpaceBetween>
          </Box>
        )}

        {activeTabId === "comments" && (
          <Box border="bordered" borderRadius="s" padding="l" backgroundColor="white" boxShadow="xs">
            <Header variant="h2">Comments</Header>
            <SpaceBetween size="m" direction="vertical">
              {application.comments.map((comment, index) => (
                <Box
                  key={index}
                  padding="s"
                  borderBottom="solid 1px #ddd"
                  backgroundColor="#f9f9f9"
                  borderRadius="xs"
                >
                  <div><strong>{comment.author_username}</strong>: {comment.content}</div>
                  <div style={{ fontSize: "0.8em", color: "#666" }}>{comment.created_at}</div>
                </Box>
              ))}
              <FormField label="Add Comment">
                <Input
                  value={commentText}
                  onChange={({ detail }) => setCommentText(detail.value)}
                />
              </FormField>
              <Button variant="primary" onClick={handleAddComment}>Add Comment</Button>
            </SpaceBetween>
          </Box>
        )}

        {activeTabId === "files" && (
          <Box border="bordered" borderRadius="s" padding="l" backgroundColor="white" boxShadow="xs">
            <Header variant="h2">Files</Header>
            <SpaceBetween size="m" direction="vertical">
              {application.file_names.length === 0 && <div>No files uploaded.</div>}
              {application.file_names.map((filename, index) => (
                <Box
                  key={index}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  padding="s"
                  borderRadius="xs"
                  backgroundColor="#f5f5f5"
                >
                  <div>{filename}</div>
                  <Button variant="link" onClick={() => onDownloadFile(filename)}>Download</Button>
                </Box>
              ))}
              <FormField label="Upload File">
                <Input type="file" onChange={(e) => setFile(e.target.files[0])} />
              </FormField>
              <Button variant="primary" onClick={handleUpload}>Upload File</Button>
            </SpaceBetween>
          </Box>
        )}
      </SpaceBetween>
    </Container>
  );
};

export default ApplicationDetails;
