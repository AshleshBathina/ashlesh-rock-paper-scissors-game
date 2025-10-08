import styled from 'styled-components'

export const EntityButton = styled.button`
  cursor: pointer;
  outline: none;
  background-color: transparent;
  border: none;
  width: 200px;
  height: 200px;
  margin-top: 30px;
  margin-bottom: 0px;
  margin-right: 30px;
  margin-left: 30px;
  @media (max-width: 767px) {
    height: 100px;
    width: 100px;
    margin: 0px;
  }
`

export const ButtonImage = styled.img`
  width: 100%;
`
