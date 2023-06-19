// SPDX-License-Identifier: Apache-2.0

pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";

contract NFT_BASE is ERC721Enumerable {
    mapping(uint => string) metadatas;
    mapping(uint => address) creators;

    string public baseURI;

    constructor(
        string memory _name,
        string memory _symbol,
        string memory baseURI_
    ) ERC721(_name, _symbol) {
        baseURI = baseURI_;
    }

    function _baseURI() internal view override returns (string memory) {
        return baseURI;
    }

    function creatorOf(uint tokenId) public view virtual returns (address) {
        address creator = creators[tokenId];
        require(
            creator != address(0),
            "ERC721: owner query for nonexistent token"
        );
        return creator;
    }

    function mint() public payable {
        uint256 supply = totalSupply();
        _safeMint(msg.sender, supply);
    }

    function mints(uint amount) public payable {
        uint256 supply = totalSupply();
        for (uint i = 0; i < amount; i++) {
            _safeMint(msg.sender, supply + i);
            creators[supply + i] = msg.sender;
        }
    }
}
