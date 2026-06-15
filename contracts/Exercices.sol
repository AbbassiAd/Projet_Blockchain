// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercice1_Operations {
    uint public a;
    uint public b;

    constructor(uint _a, uint _b) {
        a = _a;
        b = _b;
    }

    function addition1() public view returns (uint) {
        return a + b;
    }

    function addition2(uint x, uint y) public pure returns (uint) {
        return x + y;
    }
}

contract Exercice2_Convertisseur {
    function etherEnWei(uint montantEther) public pure returns (uint) {
        return montantEther * 1 ether;
    }

    function weiEnEther(uint montantWei) public pure returns (uint) {
        return montantWei / 1 ether;
    }
}

contract GestionChaines {
    string public message;

    function setMessage(string memory newMessage) public {
        message = newMessage;
    }

    function getMessage() public view returns (string memory) {
        return message;
    }

    function concatener(string memory a, string memory b) public pure returns (string memory) {
        return string.concat(a, b);
    }

    function concatenerAvec(string memory autre) public view returns (string memory) {
        return string.concat(message, autre);
    }

    function longueur(string memory s) public pure returns (uint) {
        return bytes(s).length;
    }

    function comparer(string memory a, string memory b) public pure returns (bool) {
        return keccak256(bytes(a)) == keccak256(bytes(b));
    }
}

contract Exercice4_Positive {
    function estPositif(int x) public pure returns (bool) {
        return x > 0;
    }
}

contract Exercice5_Parite {
    function estPair(int x) public pure returns (bool) {
        return x % 2 == 0;
    }

    function estImpair(int x) public pure returns (bool) {
        return x % 2 != 0;
    }
}

contract Exercice6_ListeNombres {
    uint[] public nombres;

    constructor(uint[] memory initialNombres) {
        for (uint i = 0; i < initialNombres.length; i++) {
            nombres.push(initialNombres[i]);
        }
    }

    function ajouterNombre(uint valeur) public {
        nombres.push(valeur);
    }

    function getElement(uint index) public view returns (uint) {
        require(index < nombres.length, "Index inexistant");
        return nombres[index];
    }

    function afficheTableau() public view returns (uint[] memory) {
        return nombres;
    }

    function calculerSomme() public view returns (uint somme) {
        for (uint i = 0; i < nombres.length; i++) {
            somme += nombres[i];
        }
    }
}

abstract contract Forme {
    uint public x;
    uint public y;

    constructor(uint _x, uint _y) {
        x = _x;
        y = _y;
    }

    function deplacerForme(uint dx, uint dy) public {
        x += dx;
        y += dy;
    }

    function afficheXY() public view returns (uint, uint) {
        return (x, y);
    }

    function afficheInfos() public pure virtual returns (string memory) {
        return "Je suis une forme";
    }

    function surface() public view virtual returns (uint);
}

contract Rectangle is Forme {
    uint public lo;
    uint public la;

    constructor(uint _x, uint _y, uint _lo, uint _la) Forme(_x, _y) {
        lo = _lo;
        la = _la;
    }

    function surface() public view override returns (uint) {
        return lo * la;
    }

    function afficheInfos() public pure override returns (string memory) {
        return "Je suis Rectangle";
    }

    function afficheLoLa() public view returns (uint, uint) {
        return (lo, la);
    }
}

contract Payment {
    address public recipient;

    constructor(address _recipient) {
        recipient = _recipient;
    }

    function receivePayment() public payable {
        require(msg.value > 0, "La valeur doit etre superieure a 0");
    }

    function withdraw() public {
        require(msg.sender == recipient, "Seul le destinataire peut retirer");
        payable(recipient).transfer(address(this).balance);
    }

    receive() external payable {
        receivePayment();
    }
}
