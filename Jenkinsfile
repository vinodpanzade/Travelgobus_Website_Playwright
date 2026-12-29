
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    export NVM_DIR="$HOME/.nvm"
                    source "$NVM_DIR/nvm.sh"
                    nvm use 22
                    npm ci
                '''
            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh '''
                    export NVM_DIR="$HOME/.nvm"
                    source "$NVM_DIR/nvm.sh"
                    nvm use 22
                    npx playwright install chromium
                '''
            }
        }

        stage('Run Cucumber Tests') {
            steps {
                sh '''
                    export NVM_DIR="$HOME/.nvm"
                    source "$NVM_DIR/nvm.sh"
                    nvm use 22
                    npx cucumber-js features/HomePage.feature
                '''
            }
        }
    }

    post {
        always {
            echo 'Test execution completed'
        }

        success {
            echo 'All automation tests passed!'
        }

        failure {
            echo 'Automation execution failed!'
        }
    }
}
