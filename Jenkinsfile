pipeline {
    agent any

    environment {
        IMAGE_REPO = "nourish-website"
        HELM_RELEASE = "nourish"
        CHART_DIR = "/home/ubuntu/projects/nourish/nourish-chart"
        VALUES_SECRETS = "/home/ubuntu/projects/nourish/nourish-chart/values-secrets.yaml"
        KUBECONFIG = "/etc/rancher/k3s/k3s.yaml"
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    // Unique tag per build (git short SHA). A mutable tag like ":local" lets
                    // Kubernetes think nothing changed on the next helm upgrade (the Deployment
                    // spec is textually identical), so it never recreates the Pod even though
                    // the image content behind the tag changed. A new tag each build forces a
                    // real rollout.
                    env.IMAGE_TAG = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_NAME = "${IMAGE_REPO}:${IMAGE_TAG}"
                }
            }
        }

        stage('Docker build') {
            // The Dockerfile itself runs npm ci + npm run build in its build stage, so there's
            // no separate local build step here - just build the image.
            steps {
                sh "docker build -t ${IMAGE_NAME} ."
            }
        }

        stage('Import into k3s') {
            steps {
                // Must import into containerd's "k8s.io" namespace - that's the one kubelet/CRI
                // actually reads from. The default namespace ("k3s ctr images import" with no
                // -n) is a different store that Kubernetes never looks at.
                sh "docker save ${IMAGE_NAME} | k3s ctr -n k8s.io images import -"
            }
        }

        stage('Deploy (helm upgrade)') {
            steps {
                sh """
                    helm upgrade ${HELM_RELEASE} ${CHART_DIR} \
                      -f ${VALUES_SECRETS} \
                      --set website.image=${IMAGE_NAME} \
                      --wait --timeout 180s
                """
            }
        }

        stage('Verify') {
            steps {
                sh '''
                    sleep 5
                    curl -sfo /dev/null -w "website: %{http_code}\\n" https://yiyi-cloud.duckdns.org/
                    curl -sfo /dev/null -w "apk download: %{http_code}\\n" https://yiyi-cloud.duckdns.org/download/app.apk
                '''
            }
        }
    }

    post {
        failure {
            echo 'Build or deploy failed - k3s still runs the previously deployed revision.'
        }
    }
}
