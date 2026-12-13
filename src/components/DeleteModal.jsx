import React from 'react';
import Modal from 'react-modal';

const DeleteModal = ({ isOpen, onCancel, onConfirm }) => (
    <Modal
        isOpen={isOpen}
        onRequestClose={onCancel}
        contentLabel="Delete expense"
        className="modal"
        closeTimeoutMS={200}
    >
        <h3 className="modal__title">Are you sure you want to delete this expense?</h3>
        <button className="button modal__button" onClick={onConfirm}>Yes, delete</button>
        <button className="button button--secondary modal__button" onClick={onCancel}>Cancel</button>
    </Modal>
);

export default DeleteModal;
