package com.ecommerce.ecommerce.config;

import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.MigrationInfo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;

@Component
public class FlywayInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(FlywayInitializer.class);

    @Autowired
    private DataSource dataSource;

    @Override
    public void run(String... args) {
        logger.info("====== INICIANDO FLYWAY MANUALMENTE ======");
        
        try {
            Flyway flyway = Flyway.configure()
                    .dataSource(dataSource)
                    .locations("classpath:db/migration")
                    .baselineOnMigrate(true)
                    .load();
            
            // Primeiro faz repair para corrigir checksums desatualizados
            logger.info("Executando repair...");
            flyway.repair();
            
            logger.info("Executando migrate...");
            var result = flyway.migrate();
            
            logger.info("✓ Migrations executadas com sucesso: {}", result.migrationsExecuted);
            logger.info("✓ Versão final do schema: {}", result.targetSchemaVersion);
            
            // Lista todas as migrations
            logger.info("====== HISTÓRICO DE MIGRATIONS ======");
            MigrationInfo[] migrations = flyway.info().all();
            for (MigrationInfo info : migrations) {
                logger.info("{} - {} ({})", 
                    info.getVersion(), 
                    info.getDescription(), 
                    info.getState());
            }
            logger.info("====================================");
            
        } catch (Exception e) {
            logger.error("Erro ao executar Flyway: {}", e.getMessage(), e);
            throw new RuntimeException("Falha na execução do Flyway", e);
        }
    }
}
