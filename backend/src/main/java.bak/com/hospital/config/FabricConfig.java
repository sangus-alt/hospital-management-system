package com.hospital.config;

import org.hyperledger.fabric.gateway.Contract;
import org.hyperledger.fabric.gateway.Gateway;
import org.hyperledger.fabric.gateway.Network;
import org.hyperledger.fabric.gateway.Wallet;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.nio.file.Paths;

@Configuration
public class FabricConfig {

    @Bean
    public Contract fabricContract() throws Exception {
        Wallet wallet = Wallet.createFileSystemWallet(Paths.get("wallet"));
        Gateway.Builder builder = Gateway.createBuilder();
        builder.identity(wallet, "user1").networkConfig(Paths.get("connection.json"));
        Gateway gateway = builder.connect();
        Network network = gateway.getNetwork("mychannel");
        return network.getContract("audit");
    }
}

