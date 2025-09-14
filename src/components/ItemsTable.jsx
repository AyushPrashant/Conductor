import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Table,
    Button,
    Pagination,
    TextFilter,
    Box,
    StatusIndicator
} from "@cloudscape-design/components";

const ItemsTable = ({
    items,
    paginationLimit = 10,
    selectedItems,
    setSelectedItems,
    header
}) => {
    const [filterText, setFilterText] = useState("");
    const [sortColumn, setSortColumn] = useState("id");
    const [sortDescending, setSortDescending] = useState(false);
    const [currentPageIndex, setCurrentPageIndex] = useState(1);
    const navigate = useNavigate();

    const getStatusType = (status) => {
        switch (status) {
            case "approved":
                return "success";
            case "pending":
                return "warning";
            case "rejected":
                return "error";
            default:
                return "info";
        }
    };


    const filteredSortedItems = () => {
        let updated = [...items];
        if (filterText.trim()) {
            updated = updated.filter((item) =>
                item.submitted_by_username
                    .toLowerCase()
                    .includes(filterText.toLowerCase())
            );
        }
        updated = updated.sort((a, b) => {
            let valA, valB;
            if (sortColumn === "id") {
                valA = a.id;
                valB = b.id;
            } else if (sortColumn === "submitted_by_username") {
                valA = a.submitted_by_username;
                valB = b.submitted_by_username;
            } else if (sortColumn === "submitted_at") {
                valA = a.submitted_at;
                valB = b.submitted_at;
            } else if (sortColumn === "application_status") {
                valA = a.application_status;
                valB = b.application_status;
            }
            if (valA < valB) return sortDescending ? 1 : -1;
            if (valA > valB) return sortDescending ? -1 : 1;
            return 0;
        });
        return updated;
    };

    const filteredItems = filteredSortedItems();
    const pagesCount = Math.ceil(filteredItems.length / paginationLimit);
    const paginatedItems = filteredItems.slice(
        (currentPageIndex - 1) * paginationLimit,
        currentPageIndex * paginationLimit
    );

    const handleSortingChange = (event) => {
        setSortColumn(event.detail.sortingColumn.id);
        setSortDescending(event.detail.isDescending);
    };

    const handleChangePage = (event) => {
        setCurrentPageIndex(event.detail.currentPageIndex);
    };

    return (
        <Box margin="m">
            <Table
                columnDefinitions={[
                    {
                        id: "id",
                        header: "ID",
                        cell: (item) => item.id,
                        sortingField: "id"
                    },
                    {
                        id: "submitted_by_username",
                        header: "Submitted By",
                        cell: (item) => (
                            <Button
                                variant="link"
                                onClick={() => navigate(`/view/${item.id}`)}
                            >
                                {item.submitted_by_username}
                            </Button>
                        ),
                        sortingField: "submitted_by_username",
                        enableKeyboardNavigation: true
                    },
                    {
                        id: "submitted_at",
                        header: "Submitted At",
                        cell: (item) => item.submitted_at,
                        sortingField: "submitted_at"
                    },
                    {
                        id: "application_status",
                        header: "Status",
                        cell: (item) => (
                            <StatusIndicator type={getStatusType(item.application_status)}>
                                {item.application_status.charAt(0).toUpperCase() + item.application_status.slice(1)}
                            </StatusIndicator>
                        ),
                        sortingField: "application_status"
                    }

                ]}
                items={paginatedItems}
                trackBy="id"
                selectionType="multi"
                selectedItems={selectedItems}
                onSelectionChange={({ detail }) =>
                    setSelectedItems(detail.selectedItems)
                }
                sorting={{
                    sortingColumn: { id: sortColumn },
                    isDescending: sortDescending
                }}
                onSortingChange={handleSortingChange}
                filter={
                    <TextFilter
                        filteringText={filterText}
                        onChange={({ detail }) => setFilterText(detail.filteringText)}
                        filteringPlaceholder="Find by username"
                    />
                }
                pagination={
                    <Pagination
                        currentPageIndex={currentPageIndex}
                        pagesCount={pagesCount || 1}
                        onChange={handleChangePage}
                    />
                }
                stripedRows
                enableKeyboardNavigation
                resizableColumns
                stickyHeader
                sortingDescending
                header={header}
                empty={
                    <Box textAlign="center" color="inherit">
                        No applications match your criteria
                    </Box>
                }
            />
        </Box>
    );
};

export default ItemsTable;
