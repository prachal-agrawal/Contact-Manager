import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { Contact } from "../features/contacts/types";
import ContactItem from "./ContactItem";
import "../styles/list.css";

interface ContactListProps {
  searchQuery: string;
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onEdit: (contact: Contact) => void;
  onDelete: (contactId: string) => void;
}

export default function ContactList({ searchQuery, selectedIds, setSelectedIds, onEdit, onDelete }: ContactListProps) {
  const contacts = useSelector((state: RootState) => state.contacts.list);

  const filterContacts = (contactList: Contact[], query: string): Contact[] => {
    if (!query.trim()) {
      return contactList;
    }

    const lowerQuery = query.toLowerCase();
    return contactList.filter(
      (contact) =>
        contact.fullName.toLowerCase().includes(lowerQuery) || contact.email.toLowerCase().includes(lowerQuery)
    );
  };

  const filteredContacts = filterContacts(contacts, searchQuery);
  const allSelected = filteredContacts.length > 0 && selectedIds.length === filteredContacts.length;

  const handleSelectAll = (checked: boolean): void => {
    if (checked) {
      setSelectedIds(filteredContacts?.map((c) => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean): void => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev?.filter((selectedId) => selectedId !== id));
    }
  };

  const handleDelete = (id: string): void => {
    onDelete(id);
    setSelectedIds((prev) => prev.filter((selectedId) => selectedId !== id));
  };

  // Clear selection when filtered contacts change
  useEffect(() => {
    setSelectedIds((prev) => prev?.filter((id) => filteredContacts?.some((c) => c.id === id)));
  }, [filteredContacts.length]);

  return (
    <div className="contact-list-container">
      {filteredContacts?.length === 0 ? (
        <div className="empty-state">
          <p>
            {searchQuery ? "No contacts found matching your search." : "No contacts available. Add your first contact!"}
          </p>
        </div>
      ) : (
        <table className="contacts-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  aria-label="Select all contacts"
                />
              </th>
              <th>Name</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts?.map((contact) => (
              <ContactItem
                key={contact.id}
                contact={contact}
                isSelected={selectedIds?.includes(contact.id)}
                onSelect={(checked) => handleSelectRow(contact.id, checked)}
                onEdit={() => onEdit(contact)}
                onDelete={() => handleDelete(contact.id)}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
