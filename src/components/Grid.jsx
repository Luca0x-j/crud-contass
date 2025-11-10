import React from 'react'
import styled from 'styled-components'
import axios from 'axios'
import { FaTrash, FaEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'

export const Table = styled.table`
    width: 100%;
    background-color: #fff;
    padding: 20px;
    box-shadow: 0 0 5px #ccc;
    border-radius: 5px;
    max-width: 1120px;
    margin: 20px auto;
    word-break: break-all;
`;

export const Th = styled.th`
    text-align: start;
    border-bottom: inset;
    padding-bottom: 5px;

    @media (max-width: 500px) {
        ${(props) => props.$onlyweb && 'display: none;'}
    }
`;
export const Td = styled.td`
    padding: 15px;
    text-align:  ${(props) => (props.$alignCenter ? 'center' : 'start')};
    width: ${(props) => (props.width ? props.width : 'auto')};

    @media (max-width: 500px) {
        ${(props) => props.$onlyweb && 'display: none;'}
    }
`;

const Grid = ({ users, setUsers, setOnEdit }) => {
    const handleEdit = (item) => {
        setOnEdit(item);
    };

    const handleDelete = async (id) => {
        try {
            const { data } = await axios.delete("http://localhost:8800/" + id);
            const newArray = users.filter((user) => user.id !== id);
            setUsers(newArray);
            toast.success(data);
        } catch (err) {    
            toast.error("Erro ao deletar usuário!");
            console.error(err);
        }

        setOnEdit(null);
    }
  return (
    <Table>
        <thead>
            <tr>
                <Th>Nome</Th>
                <Th>Email</Th>
                <Th $onlyweb>Fone</Th>
                <Th></Th>
                <Th></Th>
            </tr>
        </thead>
        <tbody>
            {users && users.map((item, i) => (
                <tr key={i}>
                        <Td width="30%">{item.nome}</Td>
                        <Td width="30%">{item.email}</Td>
                        <Td width="20%" $onlyweb >
                            {item.fone}
                        </Td>
                        <Td $alignCenter width="5%">
                            <FaEdit onClick={() => handleEdit(item)}/>
                        </Td>
                        <Td $alignCenter width="5%">
                            <FaTrash onClick={() => handleDelete(item.id)}/>
                        </Td>
                    </tr>
                ))}
        </tbody>
    </Table>

  );
};                       

export default Grid;