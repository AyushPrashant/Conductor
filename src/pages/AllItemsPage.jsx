import { useEffect, useState } from "react";
import { fetchOrganizationApplications } from "../api/mockApi";
import { useNavigate } from "react-router-dom";
import ItemsTable from "../components/ItemsTable";
import { Button, Box } from "@cloudscape-design/components";

const AllItemsPage = () => {
    const [applications, setApplications] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrganizationApplications().then(setApplications);
    }, []);

    const handleView = () => {
        if (selectedItems.length > 0) {
            navigate(`/view/${selectedItems[0].id}`);
        }
    };

    return (
        <Box padding="m">
            <Box fontSize="heading-xl" fontWeight="bold" color="blue.800" margin="s">
                All Organization Applications
            </Box>

            <Box textAlign="right" margin="xxl">
                <Button
                    variant="primary"
                    onClick={handleView}
                    disabled={selectedItems.length === 0}
                >
                    View
                </Button>
            </Box>

            <ItemsTable
                items={applications}
                paginationLimit={15}
                selectedItems={selectedItems}
                setSelectedItems={setSelectedItems}
                header={
                    <Box fontSize="heading-xl" fontWeight="bold" color="blue.800" margin="s">
                        Applications
                    </Box>
                }
            />

            <Box textAlign="center" margin="xxl">
                <Button variant="link" onClick={() => navigate("/")}>
                    Back to Main Page
                </Button>
            </Box>
        </Box>
    );
};

export default AllItemsPage;
