package com.ebank.config;

import com.ebank.entity.Role;
import com.ebank.entity.User;
import com.ebank.repository.RoleRepository;
import com.ebank.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize/update roles to have correct names
        Role adminRole = roleRepository.findByName("ADMIN").orElse(null);
        if (adminRole == null) {
            adminRole = new Role();
            adminRole.setName("ADMIN");
        }
        roleRepository.save(adminRole);

        Role agentRole = roleRepository.findByName("AGENT_GUICHET").orElse(null);
        if (agentRole == null) {
            agentRole = roleRepository.findByName("Agent").orElse(null);
            if (agentRole != null) {
                // Update old "Agent" role to "AGENT_GUICHET"
                System.out.println("DataInitializer: Updating role from 'Agent' to 'AGENT_GUICHET'");
                agentRole.setName("AGENT_GUICHET");
            } else {
                agentRole = new Role();
                agentRole.setName("AGENT_GUICHET");
            }
        }
        roleRepository.save(agentRole);

        Role clientRole = roleRepository.findByName("CLIENT").orElse(null);
        if (clientRole == null) {
            clientRole = new Role();
            clientRole.setName("CLIENT");
        }
        roleRepository.save(clientRole);

        // Update existing users' passwords and roles if needed
        List<User> users = userRepository.findAll();
        System.out.println("DataInitializer: Found " + users.size() + " users");
        for (User user : users) {
            System.out.println("DataInitializer: Processing user " + user.getUsername() + " with role: "
                    + (user.getRole() != null ? user.getRole().getName() : "null"));
            boolean needsUpdate = false;

            // Update password if not BCrypt encoded
            String password = user.getPassword();
            if (password != null && !password.startsWith("$2a$") && !password.startsWith("$2b$")
                    && !password.startsWith("$2y$")) {
                // Password is not BCrypt encoded, encode it
                if ("agent".equals(user.getUsername()) && "agent123".equals(password)) {
                    user.setPassword(passwordEncoder.encode("agent123"));
                } else if ("admin".equals(user.getUsername()) && "admin123".equals(password)) {
                    user.setPassword(passwordEncoder.encode("admin123"));
                } else if ("client".equals(user.getUsername()) && "client123".equals(password)) {
                    user.setPassword(passwordEncoder.encode("client123"));
                } else {
                    // For other users, assume the plain text password is the intended password
                    user.setPassword(passwordEncoder.encode(password));
                }
                needsUpdate = true;
            }

            // Assign role if missing or wrong
            Role correctRole = null;
            if ("admin".equals(user.getUsername())) {
                correctRole = roleRepository.findByName("ADMIN").orElse(null);
            } else if ("agent".equals(user.getUsername())) {
                correctRole = roleRepository.findByName("AGENT_GUICHET").orElse(null);
            } else if ("client".equals(user.getUsername())) {
                correctRole = roleRepository.findByName("CLIENT").orElse(null);
            }

            if (correctRole != null
                    && (user.getRole() == null || !correctRole.getId().equals(user.getRole().getId()))) {
                System.out.println(
                        "DataInitializer: Assigning role " + correctRole.getName() + " to user " + user.getUsername());
                user.setRole(correctRole);
                needsUpdate = true;
            }

            if (needsUpdate) {
                userRepository.save(user);
            }
        }

        // Initialize users if they don't exist
        if (userRepository.count() == 0) {
            adminRole = roleRepository.findByName("ADMIN").orElseThrow();
            agentRole = roleRepository.findByName("AGENT_GUICHET").orElseThrow();
            clientRole = roleRepository.findByName("CLIENT").orElseThrow();

            // Create admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setEmail("admin@ebank.com");
            admin.setRole(adminRole);
            userRepository.save(admin);

            // Create agent user
            User agent = new User();
            agent.setUsername("agent");
            agent.setPassword(passwordEncoder.encode("agent123"));
            agent.setEmail("agent@ebank.com");
            agent.setRole(agentRole);
            userRepository.save(agent);

            // Create client user
            User client = new User();
            client.setUsername("client");
            client.setPassword(passwordEncoder.encode("client123"));
            client.setEmail("client@ebank.com");
            client.setRole(clientRole);
            userRepository.save(client);
        }
    }
}