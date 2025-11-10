import React, { useEffect, useRef } from 'react'
import './Form.css';
import styled from 'styled-components';
import axios from 'axios';
import { toast } from 'react-toastify';

export const InputArea = styled.div`
    display: flex; 
    flex-direction: column;
    margin-bottom: 15px;
`;

export const Label = styled.label`
    margin-bottom: 5px;
    color: #2c73d2;
`;

export const Input = styled.input`
    width: 120px;
    padding: 0 10px;
    border: 1px solid #bbb;
    border-radius: 5px;
    height: 40px;
`;

export const Button = styled.button`
    padding: 10px;
    cursor: pointer;
    border: none;
    border-radius: 5px;
    background-color: #2c73d2;
    color: white;
    height: 42px;
    margin-bottom: 10px;

    &:hover {
        background-color: #1b4f9c;
    }
`;

const Form = ({ getUsers, onEdit, setOnEdit}) => {
    const ref = useRef();

    useEffect(() => {
        if (onEdit) {
            const user = ref.current;
            user.nome.value = onEdit.nome;
            user.email.value = onEdit.email;
            user.fone.value = onEdit.fone;
            user.data_nascimento.value = onEdit.data_nascimento;
        }
    }, [onEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = ref.current;

        if (!user.nome.value || !user.email.value || !user.fone.value || !user.data_nascimento.value) {
            return toast.warn("Preencha todos os campos!");
        }

        if (onEdit) {
            await axios
            .put('http://localhost:8800/' + onEdit.id, {
                nome: user.nome.value,
                email: user.email.value,
                fone: user.fone.value,
                data_nascimento: user.data_nascimento.value,
            })
            .then(({ data }) => toast.success(data))
            .catch(({ data }) => toast.error(data));
        } else {
            await axios
            .post('http://localhost:8800', {  
                nome: user.nome.value,
                email: user.email.value,
                fone: user.fone.value,
                data_nascimento: user.data_nascimento.value,
            })
            .then(({ data }) => toast.success(data))
            .catch(({ data }) => toast.error(data));
        }
    
        user.nome.value = "";
        user.email.value = "";
        user.fone.value = "";
        user.data_nascimento.value = "";

        setOnEdit(null);
        getUsers();
    };

  return (
    <form className='form-container' ref={ref} onSubmit={handleSubmit}>
        <InputArea>
            <Label >Nome</Label>
            <Input type="text" name='nome'/>
        </InputArea>
        <InputArea>
            <Label>Email</Label>
            <Input type="email" name='email'/>
        </InputArea>
        <InputArea>  
            <Label>Telefone</Label>
            <Input name='fone'/>
        </InputArea>
        <InputArea>
            <Label>Data de Nascimento</Label>
            <Input type="date" name='data_nascimento'/>
        </InputArea>
        
        <Button type='submit'>SALVAR</Button>
    </form>
  )
}

export default Form;