import { useState } from "react";
import { useDispatch } from "react-redux";
import ContactList from "./components/ContactList";
import ContactModal from "./components/ContactModal";
import SearchBar from "./components/SearchBar";
import ConfirmDialog from "./components/ConfirmDialog";
import { deleteContact, bulkDelete } from "./features/contacts/contactsSlice";
import { Contact } from "./features/contacts/types";
import logo from "./assets/logo.png";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    type: "single" | "bulk";
    contactId?: string;
    contactIds?: string[];
    count?: number;
  }>({
    isOpen: false,
    type: "single",
  });

  const handleAddContact = (): void => {
    setEditingContact(null);
    setIsModalOpen(true);
  };

  const handleEditContact = (contact: Contact): void => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  const handleDeleteClick = (contactId: string): void => {
    setDeleteDialog({
      isOpen: true,
      type: "single",
      contactId,
    });
  };

  const handleBulkDeleteClick = (): void => {
    if (selectedIds.length > 0) {
      setDeleteDialog({
        isOpen: true,
        type: "bulk",
        contactIds: selectedIds,
        count: selectedIds.length,
      });
    }
  };

  const handleConfirmDelete = (): void => {
    if (deleteDialog?.type === "single" && deleteDialog?.contactId) {
      dispatch(deleteContact(deleteDialog.contactId));
    } else if (deleteDialog?.type === "bulk" && deleteDialog?.contactIds) {
      dispatch(bulkDelete(deleteDialog.contactIds));
      setSelectedIds([]);
    }
    setDeleteDialog({ isOpen: false, type: "single" });
  };

  const handleCloseDeleteDialog = (): void => {
    setDeleteDialog({ isOpen: false, type: "single" });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <img src={logo} alt="logo" className="logo-image" />
      </header>

      {/* Main Content */}
      <main className="main-content">
        <h2 className="content-title">Contact Manager</h2>
        <div className="content-card">
          <div className="content-header">
            <div className="header-actions">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <div>
                {selectedIds.length > 0 && (
                  <button className="btn-bulk-delete" onClick={handleBulkDeleteClick}>
                    Bulk Delete ({selectedIds.length})
                  </button>
                )}
                <button className="btn-add-contact" onClick={handleAddContact}>
                  Add Contact
                </button>
              </div>
            </div>
          </div>

          <ContactList
            searchQuery={searchQuery}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            onEdit={handleEditContact}
            onDelete={handleDeleteClick}
          />
        </div>
      </main>

      {/* Contact Modal */}
      {isModalOpen && <ContactModal onClose={handleCloseModal} contact={editingContact} />}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog?.isOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title={deleteDialog?.type === "bulk" ? `Delete Contact(${deleteDialog?.count})` : "Delete Contact"}
        message={
          deleteDialog?.type === "bulk"
            ? `Are you sure you want to delete all ${deleteDialog.count} contacts? This action cannot be undone.`
            : "Are you sure you want to delete this contact? This action cannot be undone."
        }
        count={deleteDialog?.count}
      />
    </div>
  );
}
